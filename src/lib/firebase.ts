import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  AvatarColor,
  FontScale,
  QuizSessionRecord,
  ThemeMode,
  UserProfile,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity check per Firebase SDK guidelines
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export interface CloudUserDoc {
  profile: UserProfile;
  theme: ThemeMode;
  dyslexia: boolean;
  readingGuide: boolean;
  fontScale: FontScale;
  doneModules: number[];
  seenQuestionIds: string[];
}

const VALID_COLORS = new Set<AvatarColor>(['indigo', 'emerald', 'amber', 'rose', 'slate', 'teal']);
const VALID_THEMES = new Set<ThemeMode>(['light', 'warm', 'dark']);
const VALID_SCALES = new Set<FontScale>(['sm', 'md', 'lg']);

function sanitizeString(value: string, maxLen: number, fallback = ''): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<{ user: User | null; errorCode: string | null }> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { user: result.user, errorCode: null };
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code: unknown }).code)
        : 'auth/unknown';
    return { user: null, errorCode: code };
  }
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function loadCloudUserDoc(uid: string): Promise<CloudUserDoc | null> {
  const docPath = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      profile: {
        displayName: sanitizeString(String(data.displayName ?? ''), 80, 'Peserta CPNS'),
        targetFormation: sanitizeString(String(data.targetFormation ?? ''), 100, ''),
        targetScore: clampNumber(Number(data.targetScore), 50, 175, 130),
        dailyGoal: clampNumber(Number(data.dailyGoal), 1, 80, 20),
        avatarColor: VALID_COLORS.has(data.avatarColor) ? data.avatarColor : 'indigo',
      },
      theme: VALID_THEMES.has(data.theme) ? data.theme : 'light',
      dyslexia: Boolean(data.dyslexia),
      readingGuide: Boolean(data.readingGuide),
      fontScale: VALID_SCALES.has(data.fontScale) ? data.fontScale : 'md',
      doneModules: Array.isArray(data.doneModules)
        ? data.doneModules.filter((n: unknown): n is number => typeof n === 'number').slice(0, 30)
        : [],
      seenQuestionIds: Array.isArray(data.seenQuestionIds)
        ? data.seenQuestionIds.filter((s: unknown): s is string => typeof s === 'string').slice(0, 100)
        : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveCloudUserDoc(
  uid: string,
  payload: CloudUserDoc,
  existsAlready: boolean
): Promise<void> {
  const docPath = `users/${uid}`;
  const cleanPayload = {
    uid,
    displayName: sanitizeString(payload.profile.displayName, 80, 'Peserta CPNS'),
    targetFormation: sanitizeString(payload.profile.targetFormation, 100, ''),
    targetScore: clampNumber(payload.profile.targetScore, 50, 175, 130),
    dailyGoal: clampNumber(payload.profile.dailyGoal, 1, 80, 20),
    avatarColor: VALID_COLORS.has(payload.profile.avatarColor)
      ? payload.profile.avatarColor
      : 'indigo',
    theme: VALID_THEMES.has(payload.theme) ? payload.theme : 'light',
    dyslexia: Boolean(payload.dyslexia),
    readingGuide: Boolean(payload.readingGuide),
    fontScale: VALID_SCALES.has(payload.fontScale) ? payload.fontScale : 'md',
    doneModules: Array.from(new Set(payload.doneModules))
      .filter((n) => Number.isInteger(n) && n >= 0 && n <= 30)
      .slice(0, 30),
    seenQuestionIds: Array.from(new Set(payload.seenQuestionIds))
      .map((s) => sanitizeString(s, 32))
      .filter(Boolean)
      .slice(0, 100),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, 'users', uid);
    if (!existsAlready) {
      await setDoc(ref, {
        ...cleanPayload,
        createdAt: serverTimestamp(),
      });
    } else {
      const { uid: _ignoredUid, ...updatableFields } = cleanPayload;
      await updateDoc(ref, updatableFields);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsAlready ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function loadCloudSessions(uid: string): Promise<QuizSessionRecord[]> {
  const colPath = `users/${uid}/sessions`;
  try {
    const q = query(collection(db, 'users', uid, 'sessions'), where('uid', '==', uid), limit(60));
    const snap = await getDocs(q);
    const records: QuizSessionRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      records.push({
        id: String(d.id ?? docSnap.id),
        mode: d.mode === 'exam' ? 'exam' : 'study',
        batch: String(d.batch ?? 'all'),
        startedAt: String(d.startedAt ?? ''),
        completedAt: String(d.completedAt ?? ''),
        durationSec: Number(d.durationSec ?? 0),
        totalQuestions: Number(d.totalQuestions ?? 0),
        correctCount: Number(d.correctCount ?? 0),
        wrongCount: Number(d.wrongCount ?? 0),
        unansweredCount: Number(d.unansweredCount ?? 0),
        accuracyPct: Number(d.accuracyPct ?? 0),
        shuffleQuestions: Boolean(d.shuffleQuestions),
        shuffleOptions: Boolean(d.shuffleOptions),
        items: Array.isArray(d.items) ? d.items : [],
        ...(typeof d.timeLimitSec === 'number' ? { timeLimitSec: Number(d.timeLimitSec) } : {}),
        ...(typeof d.targetSecPerQuestion === 'number'
          ? { targetSecPerQuestion: Number(d.targetSecPerQuestion) }
          : {}),
        ...(typeof d.timedOut === 'boolean' ? { timedOut: d.timedOut } : {}),
        ...(typeof d.bknScore === 'number' ? { bknScore: Number(d.bknScore) } : {}),
        ...(typeof d.projectedTiuScore === 'number'
          ? { projectedTiuScore: Number(d.projectedTiuScore) }
          : {}),
      });
    });
    return records.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function saveCloudSession(uid: string, session: QuizSessionRecord): Promise<void> {
  const safeId = session.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || `sess_${Date.now()}`;
  const docPath = `users/${uid}/sessions/${safeId}`;
  const safeItems = session.items.slice(0, 80).map((item) => ({
    questionId: sanitizeString(item.questionId, 32, 'Q'),
    batch: clampNumber(item.batch, 1, 10, 1),
    scheme: sanitizeString(item.scheme, 120, 'Umum'),
    moduleIdx: clampNumber(item.moduleIdx, 0, 30, 0),
    isCorrect: Boolean(item.isCorrect),
    unanswered: Boolean(item.unanswered),
    chosenText: sanitizeString(item.chosenText, 360, ''),
    chosenReason: sanitizeString(item.chosenReason, 360, ''),
    correctText: sanitizeString(item.correctText, 360, ''),
    ...(typeof item.timeSpentSec === 'number'
      ? { timeSpentSec: clampNumber(item.timeSpentSec, 0, 3600, 0) }
      : {}),
    ...(typeof item.wasFlagged === 'boolean' ? { wasFlagged: item.wasFlagged } : {}),
  }));

  if (safeItems.length === 0) return;

  const optionalCatFields: Record<string, number | boolean> = {};
  if (typeof session.timeLimitSec === 'number') {
    optionalCatFields.timeLimitSec = clampNumber(session.timeLimitSec, 0, 86400, 0);
  }
  if (typeof session.targetSecPerQuestion === 'number') {
    optionalCatFields.targetSecPerQuestion = clampNumber(session.targetSecPerQuestion, 0, 600, 54);
  }
  if (typeof session.timedOut === 'boolean') {
    optionalCatFields.timedOut = session.timedOut;
  }
  if (typeof session.bknScore === 'number') {
    optionalCatFields.bknScore = clampNumber(session.bknScore, 0, 400, 0);
  }
  if (typeof session.projectedTiuScore === 'number') {
    optionalCatFields.projectedTiuScore = clampNumber(session.projectedTiuScore, 0, 175, 0);
  }

  try {
    await setDoc(doc(db, 'users', uid, 'sessions', safeId), {
      id: safeId,
      uid,
      mode: session.mode === 'exam' ? 'exam' : 'study',
      batch: sanitizeString(session.batch, 20, 'all'),
      startedAt: sanitizeString(session.startedAt, 40, new Date().toISOString()),
      completedAt: sanitizeString(session.completedAt, 40, new Date().toISOString()),
      durationSec: clampNumber(session.durationSec, 0, 86400, 0),
      totalQuestions: clampNumber(session.totalQuestions, 1, 80, safeItems.length),
      correctCount: clampNumber(session.correctCount, 0, safeItems.length, 0),
      wrongCount: clampNumber(session.wrongCount, 0, safeItems.length, 0),
      unansweredCount: clampNumber(session.unansweredCount, 0, safeItems.length, 0),
      accuracyPct: clampNumber(session.accuracyPct, 0, 100, 0),
      shuffleQuestions: Boolean(session.shuffleQuestions),
      shuffleOptions: Boolean(session.shuffleOptions),
      items: safeItems,
      ...optionalCatFields,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function deleteCloudSession(uid: string, sessionId: string): Promise<void> {
  const safeId = sessionId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!safeId) return;
  const docPath = `users/${uid}/sessions/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'sessions', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
