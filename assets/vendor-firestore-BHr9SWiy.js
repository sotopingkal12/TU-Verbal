import{L as Ru,I as _t,c as Pu,f as Me,F as xu,n as bu,l as Nu,w as Cu,k as Va,p as Su,o as Du,x as ku,d as Ge,y as Ou,h as Lu,M as Uu,z as Mu,A as Fu,X as qu,B as Bu,D as Hr,W as Wn,G as $u,H as Ii,_ as zu,C as ju,r as Vi,S as Gu}from"./vendor-firebase-core-CQnnzFwi.js";import{_ as ee,R as Is}from"./vendor-BAxYDV_0.js";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Kt="13.3.0";function Wu(r){Kt=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tt=new Ru("@firebase/firestore");function St(){return Tt.logLevel}function w(r,...e){if(Tt.logLevel<=Me.DEBUG){const t=e.map(Vs);Tt.debug(`Firestore (${Kt}): ${r}`,...t)}}function We(r,...e){if(Tt.logLevel<=Me.ERROR){const t=e.map(Vs);Tt.error(`Firestore (${Kt}): ${r}`,...t)}}function Re(r,...e){if(Tt.logLevel<=Me.WARN){const t=e.map(Vs);Tt.warn(`Firestore (${Kt}): ${r}`,...t)}}function Vs(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function R(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,va(r,n,t)}function va(r,e,t){let n=`FIRESTORE (${Kt}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw We(n),new Error(n)}function I(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||va(e,s,n)}function C(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ku(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=Ku(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}}function S(r,e){return r<e?-1:r>e?1:0}function gn(r,e){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++){const s=r.charAt(n),i=e.charAt(n);if(s!==i)return Yr(s)===Yr(i)?S(s,i):Yr(s)?1:-1}return S(r.length,e.length)}const Qu=55296,Hu=57343;function Yr(r){const e=r.charCodeAt(0);return e>=Qu&&e<=Hu}function Bt(r,e,t){return r.length===e.length&&r.every(((n,s)=>t(n,e[s])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q{constructor(e,t){this.comparator=e,this.root=t||te.EMPTY}insert(e,t){return new q(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,te.BLACK,null,null))}remove(e){return new q(this.comparator,this.root.remove(e,this.comparator).copy(null,null,te.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,n)=>(e(t,n),!1)))}toString(){const e=[];return this.inorderTraversal(((t,n)=>(e.push(`${t}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Kn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Kn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Kn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Kn(this.root,e,this.comparator,!0)}}class Kn{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class te{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??te.RED,this.left=s??te.EMPTY,this.right=i??te.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new te(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this;const i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return te.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return te.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,te.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,te.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw R(43730,{key:this.key,value:this.value});if(this.right.isRed())throw R(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw R(27949);return e+(this.isRed()?0:1)}}te.EMPTY=null,te.RED=!0,te.BLACK=!1;te.EMPTY=new class{constructor(){this.size=0}get key(){throw R(57766)}get value(){throw R(16141)}get color(){throw R(16727)}get left(){throw R(29726)}get right(){throw R(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new te(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K{constructor(e){this.comparator=e,this.data=new q(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,n)=>(e(t),!1)))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new vi(this.data.getIterator())}getIteratorFrom(e){return new vi(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((n=>{t=t.add(n)})),t}isEqual(e){if(!(e instanceof K)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new K(this.comparator);return t.data=e,t}}class vi{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class T extends xu{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ne="__name__";class be{constructor(e,t,n){t===void 0?t=0:t>e.length&&R(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&R(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return be.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof be?e.forEach((n=>{t.push(n)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const i=be.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return S(e.length,t.length)}static compareSegments(e,t){const n=be.isNumericId(e),s=be.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?be.extractNumericId(e).compare(be.extractNumericId(t)):gn(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return _t.fromString(e.substring(4,e.length-2))}}class L extends be{construct(e,t,n){return new L(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new T(p.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter((s=>s.length>0)))}return new L(t)}static emptyPath(){return new L([])}}const Yu=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let Ee=class Dt extends be{construct(e,t,n){return new Dt(e,t,n)}static isValidIdentifier(e){return Yu.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Dt.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ne}static keyField(){return new Dt([Ne])}static fromServerFormat(e){const t=[];let n="",s=0;const i=()=>{if(n.length===0)throw new T(p.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let a=!1;for(;s<e.length;){const o=e[s];if(o==="\\"){if(s+1===e.length)throw new T(p.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new T(p.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new T(p.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Dt(t)}static emptyPath(){return new Dt([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(e){this.fields=e,e.sort(Ee.comparator)}static empty(){return new ge([])}unionWith(e){let t=new K(Ee.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new ge(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Bt(this.fields,e.fields,((t,n)=>t.isEqual(n)))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function ht(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function Ju(r,e){const t=[];for(const n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function Aa(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v{constructor(e){this.path=e}static fromPath(e){return new v(L.fromString(e))}static fromName(e){return new v(L.fromString(e).popFirst(5))}static empty(){return new v(L.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&L.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return L.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new v(new L(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ra(r,e,t){if(!t)throw new T(p.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Xu(r,e,t,n){if(e===!0&&n===!0)throw new T(p.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Ai(r){if(!v.isDocumentKey(r))throw new T(p.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Ri(r){if(v.isDocumentKey(r))throw new T(p.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Ln(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function vr(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":R(12329,{type:typeof r})}function Ie(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new T(p.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=vr(r);throw new T(p.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j(r,e){const t={typeString:r};return e&&(t.value=e),t}function Un(r,e){if(!Ln(r))throw new T(p.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}const o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new T(p.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pi=-62135596800,xi=1e6;class U{static now(){return U.fromMillis(Date.now())}static fromDate(e){return U.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*xi);return new U(t,n)}static fromInstant(e){if(!e||typeof e.t!="bigint")throw new T(p.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return U._fromEpochNanoseconds(e.t)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{const s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new U(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new T(p.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new T(p.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Pi)throw new T(p.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new T(p.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/xi}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new T(p.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?S(this.nanoseconds,e.nanoseconds):S(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:U._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Un(e,U._jsonSchema))return new U(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Pi;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}U._jsonSchemaVersion="firestore/timestamp/1.0",U._jsonSchema={type:j("string",U._jsonSchemaVersion),seconds:j("number"),nanoseconds:j("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Pa("Invalid base64 string: "+i):i}})(e);return new $(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new $(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return S(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}$.EMPTY_BYTE_STRING=new $("");const Zu=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function tt(r){if(I(!!r,39018),typeof r=="string"){let e=0;const t=Zu.exec(r);if(I(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:z(r.seconds),nanos:z(r.nanos)}}function z(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function It(r){return typeof r=="string"?$.fromBase64String(r):$.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xa="server_timestamp",ba="__type__",Na="__previous_value__",Ca="__local_write_time__";function As(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[ba])==null?void 0:n.stringValue)===xa}function Mn(r){const e=r.mapValue.fields[Na];return As(e)?Mn(e):e}function $t(r){const e=tt(r.mapValue.fields[Ca].timestampValue);return new U(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ec{constructor(e,t,n,s,i,a,o,u,c,l,h,d,g){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=l,this.apiKey=h,this._customHeaders=d,this.grpcFlowControlWindow=g}}const ar="(default)";class yn{constructor(e,t){this.projectId=e,this.database=t||ar}static empty(){return new yn("","")}get isDefaultDatabase(){return this.database===ar}isEqual(e){return e instanceof yn&&e.projectId===this.projectId&&e.database===this.database}}function tc(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new T(p.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new yn(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P{constructor(){this.exponent=0,this.i=0n,this.o=0n,this.u=new Array(4).fill(0n),this.l=new Array(6).fill(0n),this.h=new Array(6).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(12).fill(0n)}static I(e,t){let n=new P;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.i=0n,this.o=0n;let n=this.T,s=this.R(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<P.A)return;if(t>P.V)return void(this.exponent=Number(P.m));let i=this.p(t,n);this.S(t,i,n)}R(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>P.v){let i=e[P.v]>=5,a=new Array(P.v).fill(0);for(let o=0;o<P.v;o++)a[o]=e[o+n];i&&(s+=this.D(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.C(t);return s}C(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}D(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}p(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/P.F;return Math.floor(Number(e)*P.O+this.log2(s))}log2(e){return P.M*Math.log(e)}S(e,t,n){let s=this.u;this.N(-t,s);let i=this.P;this.B(n,s,i),this.L(i),BigInt(s[0])!=BigInt(-e)&&this.L(i),t+=this.$(i),(t+=P.U)<=0||(t+=this.k(i),BigInt(t)>=P.m?this.exponent=Number(P.m):(this.exponent=Number(t),this.i=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.o=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}N(e,t){if(e==0)return void this.q(P.K[0],t);let n=P.K;e<0&&(e=-e,n=P.W);let s=P.G,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.q(n[i],t),a=!1):this.j(t,n[i],t),e-=s),i-=1,s*=.5}q(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}j(e,t,n){this.H(e,t,this.P);let s=this.J(this.P);this.Y(this.P,n),n[0]=e[0]+t[0]+BigInt(s)}H(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.Z(e,this.l),this.Z(t,this.h);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.l[s]*this.h[i];n[i+s+1]=n[i+s+1]+(a&P.X)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=P.X}J(e){let t=0;for(;this.ee(e);)this.L(e),t-=1;return t}ee(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}B(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.h;this.Z(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let u=e[a]*s[o];n[o+a+1]=n[o+a+1]+(u&P.X)&0xffffffffffffffffn,n[o+a]=n[o+a]+(u>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=P.X}L(e){let t=e.length-1;e[0]&=P.X,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=P.X}$(e){let t=31-P.te(e[0]);return t!=0&&this.ne(e,t),t}k(e){return this.re(e,5,100n),this.re(e,4,0x80000000n),(e[0]&P.ie<<1n)!=0n?(this.ne(e,1),1):0}Y(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}Z(e,t){t[0]=e[1]>>32n,t[1]=e[1]&P.X,t[2]=e[2]>>32n,t[3]=e[2]&P.X,t[4]=e[3]>>32n,t[5]=e[3]&P.X}ne(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&P.X;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&P.X|e[a+1]>>s);e[n]=e[n]<<i&P.X}}re(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&P.ie)!=0n;i--)e[i]&=P.X,e[i-1]+=1n}static te(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Y,Ut,rs,Zn,er,sn;P.v=59,P.V=646456993,P.A=-646457032,P.F=0xccccccccccccd00,P.se=0x8000000000000000n,P.G=2147483648,P.X=0x00000000ffffffffn,P.ie=0xffffffff00000000n,P.O=Math.log(10)/Math.log(2),P.M=1/Math.log(2),P.U=2147483647,P.m=0xffffffffn,P.K=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],P.W=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];class A{constructor(e,t,n,s){this.negative=e,this._e=t,this.i=n,this.o=s}exponent(){return this._e-P.U}oe(){return this._e===0&&this.i===0n&&this.o===0n}ae(){return this._e===ee(A,Y,"f",Ut)&&this.i===0n&&this.o===0n}isNaN(){return this._e===ee(A,Y,"f",Ut)&&!(this.i===0n&&this.o===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this._e<e._e?t:this._e>e._e?n:this.i<e.i?t:this.i>e.i?n:this.o<e.o?t:this.o>e.o?n:0}debug(){return(this.negative?"+":"-")+ee(A,Y,"m",rs).call(A,this.i)+ee(A,Y,"m",rs).call(A,this.o)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return A.NaN;if(!isFinite(e))return e<0?A.ue:A.ce;if(e===0)return Math.sign(1/e)>0?A.le:A.Ee;const t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);const n=t.getBigUint64(0);let s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){const a=P.te(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new A(e<0,ee(A,Y,"m",sn).call(A,i-1023),s,0n)}static fromString(e){if(e==="NaN")return A.NaN;if(e==="-Infinity")return A.ue;if(e==="Infinity"||e==="+Infinity")return A.ce;const t=new Array(e.length).fill(0);let n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ee(A,Y,"m",Zn).call(A,e,n);)t[s++]=ee(A,Y,"m",er).call(A,e,n++);if(e[n]==="."){const u=++n;for(;ee(A,Y,"m",Zn).call(A,e,n);)t[s++]=ee(A,Y,"m",er).call(A,e,n++);i=u-n}if(e[n]==="e"||e[n]==="E"){let u=0;n++;let c=1;e[n]==="-"?(c=-1,n++):e[n]==="+"&&n++;const l=n;for(;ee(A,Y,"m",Zn).call(A,e,n);)if(u=10*u+ee(A,Y,"m",er).call(A,e,n++),n-l>9)throw new Error("Exponent too large "+e);if(n===l)throw new Error("Invalid number "+e);i+=u*c}if(s===0||n!==e.length)throw new Error("Invalid number "+e);const o=P.I(t.slice(0,s),i);return new A(a,o.exponent,o.i,o.o)}}Y=A,rs=function(e){return e.toString(16).padStart(16,"0")},Zn=function(e,t){const n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},er=function(e,t){return e.codePointAt(t)-48},sn=function(e){return e+P.U},Ut={value:Number(P.m)},A.le=new A(!1,0,0n,0n),A.Ee=new A(!0,0,0n,0n),A.NaN=new A(!1,ee(A,Y,"f",Ut),1n<<63n,0n),A.ue=new A(!0,ee(A,Y,"f",Ut),0n,0n),A.ce=new A(!1,ee(A,Y,"f",Ut),0n,0n),new A(!0,ee(A,Y,"m",sn).call(A,63),0n,0n),new A(!1,ee(A,Y,"m",sn).call(A,0),0n,0n),new A(!0,ee(A,Y,"m",sn).call(A,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rs=-1;function Ar(r){return r==null}function En(r){return r===0&&1/r==-1/0}function nc(r){return typeof r=="number"&&Number.isInteger(r)&&!En(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function ss(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ps="__type__",xs="__vector__",Tn="value",rc="server_timestamp",Sa="__min__",bs="__max__",Je="__regex__",or="pattern",ur="options",wn="__oid__",At="__int__",nt="__decimal128__",pt="__request_timestamp__",cr="seconds",lr="increment",Rr="__binary__",zt={nullValue:"NULL_VALUE"},Qn={mapValue:{}};var F,we;(we=F||(F={})).he="regexValue",we.Te="bsonObjectIdValue",we.Pe="int32Value",we.Ie="decimal128Value",we.Re="bsonTimestampValue",we.Ae="bsonBinaryValue",we.Ve="minKeyValue",we.de="maxKeyValue",we.fe="maxValue",we.me="vectorValue",we.pe="serverTimestampValue",we.ge="regularMapValue";const bi={[xs]:F.me,[bs]:F.fe,[rc]:F.pe},Da={[Je]:F.he,[wn]:F.Te,[At]:F.Pe,[nt]:F.Ie,[pt]:F.Re,[Rr]:F.Ae,[Sa]:F.Ve,[bs]:F.de},sc=new Set(Object.values(Da)),de={booleanValue:!0},X={booleanValue:!1};function Q(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return R(28295,{value:r});switch(qa(r)){case F.pe:return 6;case F.fe:return 9007199254740991;case F.me:return 14;case F.he:return 12;case F.Te:return 10;case F.Pe:case F.Ie:return 3;case F.Re:return 5;case F.Ae:return 8;case F.Ve:return 1;case F.de:return 16;default:return 15}}function Ve(r,e,t){if(r===e)return!0;const n=Q(r);if(n!==Q(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return $t(r).isEqual($t(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;const o=tt(i.timestampValue),u=tt(a.timestampValue);return o.seconds===u.seconds&&o.nanos===u.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return Ua(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return z(i.geoPointValue.latitude)===z(a.geoPointValue.latitude)&&z(i.geoPointValue.longitude)===z(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(ve(i)&&ve(a))return Oa(i,a)===0;if("integerValue"in i&&"integerValue"in a||rt(i)&&rt(a))return Vn(i)===Vn(a);let u,c;if("doubleValue"in i&&"doubleValue"in a)u=z(i.doubleValue),c=z(a.doubleValue);else{if(!(o!=null&&o.ye))return!1;u=z(i.integerValue??i.doubleValue),c=z(a.integerValue??a.doubleValue)}return u===c?!!(o!=null&&o.we)||En(u)===En(c):!!(o===void 0||o.be)&&isNaN(u)&&isNaN(c)})(r,e,t);case 13:return Bt(r.arrayValue.values||[],e.arrayValue.values||[],((s,i)=>Ve(s,i,t)));case 14:case 15:return(function(i,a,o){const u=i.mapValue.fields||{},c=a.mapValue.fields||{};if(wt(u)!==wt(c))return!1;for(const l in u)if(u.hasOwnProperty(l)&&(c[l]===void 0||!Ve(u[l],c[l],o)))return!1;return!0})(r,e,t);case 5:return La(r,e)===0;case 12:return Ma(r,e)===0;case 10:return Fa(r,e)===0;default:return R(52216,{left:r})}}function In(r,e){return(r.values||[]).find((t=>Ve(t,e)))!==void 0}function me(r,e){if(r===e)return 0;const t=Q(r),n=Q(e);if(t!==n)return S(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return S(r.booleanValue,e.booleanValue);case 3:return vn(r,e);case 4:return Ci(r.timestampValue,e.timestampValue);case 6:return Ci($t(r),$t(e));case 7:return gn(r.stringValue,e.stringValue);case 8:return Ua(r,e);case 9:return(function(i,a){const o=i.split("/"),u=a.split("/");for(let c=0;c<o.length&&c<u.length;c++){const l=S(o[c],u[c]);if(l!==0)return l}return S(o.length,u.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){const o=S(z(i.latitude),z(a.latitude));return o!==0?o:S(z(i.longitude),z(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Si(r.arrayValue,e.arrayValue);case 14:return(function(i,a){var d,g,y,x;const o=i.fields||{},u=a.fields||{},c=(d=o[Tn])==null?void 0:d.arrayValue,l=(g=u[Tn])==null?void 0:g.arrayValue,h=S(((y=c==null?void 0:c.values)==null?void 0:y.length)||0,((x=l==null?void 0:l.values)==null?void 0:x.length)||0);return h!==0?h:Si(c,l)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Qn.mapValue&&a===Qn.mapValue)return 0;if(i===Qn.mapValue)return 1;if(a===Qn.mapValue)return-1;const o=i.fields||{},u=Object.keys(o),c=a.fields||{},l=Object.keys(c);u.sort(),l.sort();for(let h=0;h<u.length&&h<l.length;++h){const d=gn(u[h],l[h]);if(d!==0)return d;const g=me(o[u[h]],c[l[h]]);if(g!==0)return g}return S(u.length,l.length)})(r.mapValue,e.mapValue);case 5:return La(r,e);case 12:return Ma(r,e);case 10:return Fa(r,e);default:throw R(23264,{Se:t})}}function Vn(r){let e;return e=rt(r)?r.mapValue.fields[At].integerValue:r.integerValue||r.doubleValue,z(e)}function ka(r){return r.mapValue.fields[nt].stringValue}function vn(r,e){if(ve(r)||ve(e))return Oa(r,e);const t=Vn(r),n=Vn(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:S(t,n)}function Oa(r,e){const t=Ni(r),n=Ni(e);return t.oe()&&n.oe()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Ni(r){return ve(r)?A.fromString(ka(r)):A.fromNumber(Vn(r))}function Ci(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return S(r,e);const t=tt(r),n=tt(e),s=S(t.seconds,n.seconds);return s!==0?s:S(t.nanos,n.nanos)}function Si(r,e){const t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){const i=me(t[s],n[s]);if(i!==void 0&&i!==0)return i}return S(t.length,n.length)}function La(r,e){var o,u,c,l,h,d,g,y,x,V,k,M;const t=(c=(u=(o=r.mapValue.fields)==null?void 0:o[pt].mapValue)==null?void 0:u.fields)==null?void 0:c[cr],n=(d=(h=(l=e.mapValue.fields)==null?void 0:l[pt].mapValue)==null?void 0:h.fields)==null?void 0:d[cr],s=(x=(y=(g=r.mapValue.fields)==null?void 0:g[pt].mapValue)==null?void 0:y.fields)==null?void 0:x[lr],i=(M=(k=(V=e.mapValue.fields)==null?void 0:V[pt].mapValue)==null?void 0:k.fields)==null?void 0:M[lr],a=vn(t,n);return a!==0?a:vn(s,i)}function Di(r){var o;if("bytesValue"in r)return{subtype:0,bytes:It(r.bytesValue)};const e=(o=r.mapValue)==null?void 0:o.fields,t=e==null?void 0:e[Rr],n=t==null?void 0:t.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");const s=It(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");const i=s[0],a=s.slice(1);return{subtype:i,bytes:$.fromUint8Array(a)}}function Ua(r,e){const t=Di(r),n=Di(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function Ma(r,e){var c,l,h,d,g,y,x,V,k,M,re,He,xe,Nt,Ct,tn;const t=r.mapValue.fields,n=((d=(h=(l=(c=t==null?void 0:t[Je])==null?void 0:c.mapValue)==null?void 0:l.fields)==null?void 0:h[or])==null?void 0:d.stringValue)??"",s=((V=(x=(y=(g=t==null?void 0:t[Je])==null?void 0:g.mapValue)==null?void 0:y.fields)==null?void 0:x[ur])==null?void 0:V.stringValue)??"",i=e.mapValue.fields,a=((He=(re=(M=(k=i==null?void 0:i[Je])==null?void 0:k.mapValue)==null?void 0:M.fields)==null?void 0:re[or])==null?void 0:He.stringValue)??"",o=((tn=(Ct=(Nt=(xe=i==null?void 0:i[Je])==null?void 0:xe.mapValue)==null?void 0:Nt.fields)==null?void 0:Ct[ur])==null?void 0:tn.stringValue)??"",u=gn(n,a);return u!==0?u:S(s,o)}function Fa(r,e){var t,n,s,i;return gn(((n=(t=r.mapValue.fields)==null?void 0:t[wn])==null?void 0:n.stringValue)??"",((i=(s=e.mapValue.fields)==null?void 0:s[wn])==null?void 0:i.stringValue)??"")}function jt(r){return is(r)}function is(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){const n=tt(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return It(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return v.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(const i of t.values||[])s?s=!1:n+=",",n+=is(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){const n=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const a of n)i?i=!1:s+=",",s+=`${a}:${is(t.fields[a])}`;return s+"}"})(r.mapValue):R(61005,{value:r})}function hr(r){switch(Q(r)){case 0:case 2:return 4;case 3:return ve(r)?16:8;case 4:case 11:return 16;case 6:const e=Mn(r);return e?16+hr(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?It(r.bytesValue).approximateByteSize():ki(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce(((s,i)=>s+hr(i)),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return ki(r.mapValue);default:throw R(13486,{value:r})}}function ki(r){let e=0;return ht(r.fields,((t,n)=>{e+=t.length+hr(n)})),e}function Oi(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Ce(r){return!!r&&"integerValue"in r}function Se(r){return!!r&&"doubleValue"in r}function ve(r){var t;if(!((t=r.mapValue)!=null&&t.fields))return!1;const e=r.mapValue.fields;return wt(e)===1&&e[nt]&&!!e[nt].stringValue}function rt(r){var t,n;if(!((t=r.mapValue)!=null&&t.fields))return!1;const e=r.mapValue.fields;return wt(e)===1&&((n=e[At])==null?void 0:n.integerValue)!==void 0}function Ke(r){return Ce(r)||Se(r)||!!r&&rt(r)||!!r&&ve(r)}function Gt(r){return!!r&&"arrayValue"in r}function ye(r){return!!r&&"nullValue"in r}function Z(r){return!(!Se(r)||!isNaN(Number(r.doubleValue)))||!(!ve(r)||ka(r)!=="NaN")}function gt(r){return!!r&&"mapValue"in r}function qa(r){var n,s;if(!((n=r.mapValue)!=null&&n.fields))return F.ge;const e=r.mapValue.fields,t=(s=e[Ps])==null?void 0:s.stringValue;if(t&&bi[t])return bi[t];if(wt(e)===1){const i=Object.keys(e);return Da[i[0]]??F.ge}return F.ge}function as(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[Ps])==null?void 0:n.stringValue)===xs}function os(r){var e,t;return(t=(((e=r==null?void 0:r.mapValue)==null?void 0:e.fields)||{})[Tn])==null?void 0:t.arrayValue}function cn(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){const e={mapValue:{fields:{}}};return ht(r.mapValue.fields,((t,n)=>e.mapValue.fields[t]=cn(n))),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=cn(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce{constructor(e){this.value=e}static empty(){return new ce({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!gt(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=cn(t)}setAll(e){let t=Ee.emptyPath(),n={},s=[];e.forEach(((a,o)=>{if(!t.isImmediateParentOf(o)){const u=this.getFieldsMap(t);this.applyChanges(u,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=cn(a):s.push(o.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){const t=this.field(e.popLast());gt(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ve(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];gt(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){ht(t,((s,i)=>e[s]=i));for(const s of n)delete e[s]}clone(){return new ce(cn(this.value))}}function Ba(r){const e=[];return ht(r.fields,((t,n)=>{const s=new Ee([t]);if(gt(n)&&!(function(a){return sc.has(qa(a))})(n)){const i=Ba(n.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)})),new ge(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ns(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:En(e)?"-0":e}}function Mt(r){return{integerValue:""+r}}function Pr(r,e,t){return nc(e)?Mt(e):Ns(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr{constructor(){this._=void 0}}function ic(r,e,t){return r instanceof An?(function(s,i){const a={fields:{[ba]:{stringValue:xa},[Ca]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&As(i)&&(i=Mn(i)),i&&(a.fields[Na]=i),{mapValue:a}})(t,e):r instanceof Rn?za(r,e):r instanceof Pn?ja(r,e):r instanceof xn?(function(s,i){const a=$a(s,i),o=Li(a)+Li(s.xe);return ve(a)||ve(s.xe)?{mapValue:{fields:{[nt]:{stringValue:o.toString()}}}}:rt(a)?Se(s.xe)?{doubleValue:o}:Ce(s.xe)?{integerValue:o.toString()}:{mapValue:{fields:{[At]:Mt(o)}}}:Ce(a)&&(Ce(s.xe)||rt(s.xe))?Mt(o):Ns(s.serializer,o)})(r,e):r instanceof fr?(function(s,i){return!Ke(i)||Z(s.xe)?s.xe:Z(i)?i:vn(s.xe,i)<0?s.xe:i})(r,e):r instanceof dr?(function(s,i){return!Ke(i)||Z(s.xe)?s.xe:Z(i)?i:vn(s.xe,i)>0?s.xe:i})(r,e):void 0}function ac(r,e,t){return r instanceof Rn?za(r,e):r instanceof Pn?ja(r,e):t}function $a(r,e){return r instanceof xn?Ke(e)?e:{integerValue:0}:null}class An extends xr{}class Rn extends xr{constructor(e){super(),this.elements=e}}function za(r,e){const t=Ga(e);for(const n of r.elements)t.some((s=>Ve(s,n)))||t.push(n);return{arrayValue:{values:t}}}class Pn extends xr{constructor(e){super(),this.elements=e}}function ja(r,e){let t=Ga(e);for(const n of r.elements)t=t.filter((s=>!Ve(s,n)));return{arrayValue:{values:t}}}class Cs extends xr{constructor(e,t){super(),this.serializer=e,this.xe=t}}class xn extends Cs{}class fr extends Cs{}class dr extends Cs{}function Li(r){return Ce(r)?z(r.integerValue):Se(r)?z(r.doubleValue):rt(r)?z(r.mapValue.fields[At].integerValue):ve(r)?parseFloat(r.mapValue.fields[nt].stringValue):0}function Ga(r){return Gt(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oc{constructor(e,t){this.field=e,this.transform=t}}function uc(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Rn&&s instanceof Rn||n instanceof Pn&&s instanceof Pn?Bt(n.elements,s.elements,Ve):n instanceof xn&&s instanceof xn||n instanceof fr&&s instanceof fr||n instanceof dr&&s instanceof dr?Ve(n.xe,s.xe):n instanceof An&&s instanceof An})(r.transform,e.transform)}class cc{constructor(e,t){this.version=e,this.transformResults=t}}class Ae{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ae}static exists(e){return new Ae(void 0,e)}static updateTime(e){return new Ae(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function tr(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class br{}function Wa(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Ss(r.key,Ae.none()):new Fn(r.key,r.data,Ae.none());{const t=r.data,n=ce.empty();let s=new K(Ee.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new ft(r.key,n,new ge(s.toArray()),Ae.none())}}function lc(r,e,t){r instanceof Fn?(function(s,i,a){const o=s.value.clone(),u=Mi(s.fieldTransforms,i,a.transformResults);o.setAll(u),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof ft?(function(s,i,a){if(!tr(s.precondition,i))return void i.convertToUnknownDocument(a.version);const o=Mi(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(Ka(s)),u.setAll(o),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ln(r,e,t,n){return r instanceof Fn?(function(i,a,o,u){if(!tr(i.precondition,a))return o;const c=i.value.clone(),l=Fi(i.fieldTransforms,u,a);return c.setAll(l),a.convertToFoundDocument(a.version,c).setHasLocalMutations(),null})(r,e,t,n):r instanceof ft?(function(i,a,o,u){if(!tr(i.precondition,a))return o;const c=Fi(i.fieldTransforms,u,a),l=a.data;return l.setAll(Ka(i)),l.setAll(c),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((h=>h.field)))})(r,e,t,n):(function(i,a,o){return tr(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function hc(r,e){let t=null;for(const n of r.fieldTransforms){const s=e.data.field(n.field),i=$a(n.transform,s||null);i!=null&&(t===null&&(t=ce.empty()),t.set(n.field,i))}return t||null}function Ui(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Bt(n,s,((i,a)=>uc(i,a)))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class Fn extends br{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ft extends br{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Ka(r){const e=new Map;return r.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const n=r.data.field(t);e.set(t,n)}})),e}function Mi(r,e,t){const n=new Map;I(r.length===t.length,32656,{ve:t.length,De:r.length});for(let s=0;s<t.length;s++){const i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,ac(a,o,t[s]))}return n}function Fi(r,e,t){const n=new Map;for(const s of r){const i=s.transform,a=t.data.field(s.field);n.set(s.field,ic(i,a,e))}return n}class Ss extends br{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class fc extends br{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr{constructor(e,t){this.position=e,this.inclusive=t}}function qi(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){const i=e[s],a=r.position[s];if(i.field.isKeyField()?n=v.comparator(v.fromName(a.referenceValue),t.key):n=me(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function Bi(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Ve(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qa{}class W extends Qa{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new mc(e,t,n):t==="array-contains"?new gc(e,n):t==="in"?new yc(e,n):t==="not-in"?new Ec(e,n):t==="array-contains-any"?new Tc(e,n):new W(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new pc(e,n):new _c(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(me(t,this.value)):t!==null&&Q(this.value)===Q(t)&&this.matchesComparison(me(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return R(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Pe extends Qa{constructor(e,t){super(),this.filters=e,this.op=t,this.Ce=null}static create(e,t){return new Pe(e,t)}matches(e){return Ha(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Ce!==null||(this.Ce=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Ce}getFilters(){return Object.assign([],this.filters)}}function Ha(r){return r.op==="and"}function Ya(r){return dc(r)&&Ha(r)}function dc(r){for(const e of r.filters)if(e instanceof Pe)return!1;return!0}function us(r){if(r instanceof W)return r.field.canonicalString()+r.op.toString()+jt(r.value);if(Ya(r))return r.filters.map((e=>us(e))).join(",");{const e=r.filters.map((t=>us(t))).join(",");return`${r.op}(${e})`}}function Ja(r,e){return r instanceof W?(function(n,s){return s instanceof W&&n.op===s.op&&n.field.isEqual(s.field)&&Ve(n.value,s.value)})(r,e):r instanceof Pe?(function(n,s){return s instanceof Pe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce(((i,a,o)=>i&&Ja(a,s.filters[o])),!0):!1})(r,e):void R(19439)}function Xa(r){return r instanceof W?(function(t){return`${t.field.canonicalString()} ${t.op} ${jt(t.value)}`})(r):r instanceof Pe?(function(t){return t.op.toString()+" {"+t.getFilters().map(Xa).join(" ,")+"}"})(r):"Filter"}class mc extends W{constructor(e,t,n){super(e,t,n),this.key=v.fromName(n.referenceValue)}matches(e){const t=v.comparator(e.key,this.key);return this.matchesComparison(t)}}class pc extends W{constructor(e,t){super(e,"in",t),this.keys=Za("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class _c extends W{constructor(e,t){super(e,"not-in",t),this.keys=Za("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Za(r,e){var t;return(((t=e.arrayValue)==null?void 0:t.values)||[]).map((n=>v.fromName(n.referenceValue)))}class gc extends W{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Gt(t)&&In(t.arrayValue,this.value)}}class yc extends W{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&In(this.value.arrayValue,t)}}class Ec extends W{constructor(e,t){super(e,"not-in",t)}matches(e){if(In(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!In(this.value.arrayValue,t)}}class Tc extends W{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Gt(t)||!t.arrayValue.values)&&t.arrayValue.values.some((n=>In(this.value.arrayValue,n)))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr{constructor(e,t="asc"){this.field=e,this.dir=t}}function wc(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N{static fromTimestamp(e){return new N(e)}static min(){return new N(new U(0,0))}static max(){return new N(new U(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ae{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new ae(e,0,N.min(),N.min(),N.min(),ce.empty(),0)}static newFoundDocument(e,t,n,s){return new ae(e,1,t,N.min(),n,s,0)}static newNoDocument(e,t){return new ae(e,2,t,N.min(),N.min(),ce.empty(),0)}static newUnknownDocument(e,t){return new ae(e,3,t,N.min(),N.min(),ce.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(N.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ce.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ce.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=N.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ae&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ae(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bn=-1;function Ic(r,e){const t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=N.fromTimestamp(n===1e9?new U(t+1,0):new U(t,n));return new st(s,v.empty(),e)}function Vc(r){return new st(r.readTime,r.key,bn)}class st{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new st(N.min(),v.empty(),bn)}static max(){return new st(N.max(),v.empty(),bn)}}function vc(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=v.comparator(r.documentKey,e.documentKey),t!==0?t:S(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ac{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Fe=null}}function $i(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Ac(r,e,t,n,s,i,a)}function eo(r){const e=C(r);if(e.Fe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((n=>us(n))).join(","),t+="|ob:",t+=e.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),Ar(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((n=>jt(n))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((n=>jt(n))).join(",")),e.Fe=t}return e.Fe}function to(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!wc(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!Ja(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!Bi(r.startAt,e.startAt)&&Bi(r.endAt,e.endAt)}function mt(r){return!!r.isCorePipeline}function no(r){return!!r.path&&v.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=u,this.Oe=null,this.Me=null,this.Ne=null,this.startAt,this.endAt}}function Rc(r,e,t,n,s,i,a,o){return new qn(r,e,t,n,s,i,a,o)}function Ds(r){return new qn(r)}function zi(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function Pc(r){return v.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ro(r){return r.collectionGroup!==null}function hn(r){const e=C(r);if(e.Oe===null){e.Oe=[];const t=new Set;for(const i of e.explicitOrderBy)e.Oe.push(i),t.add(i.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new K(Ee.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((c=>{c.isInequality()&&(o=o.add(c.field))}))})),o})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Oe.push(new pr(i,n))})),t.has(Ee.keyField().canonicalString())||e.Oe.push(new pr(Ee.keyField(),n))}return e.Oe}function De(r){const e=C(r);return e.Me||(e.Me=xc(e,hn(r))),e.Me}function xc(r,e){if(r.limitType==="F")return $i(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new pr(s.field,i)}));const t=r.endAt?new mr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new mr(r.startAt.position,r.startAt.inclusive):null;return $i(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function cs(r,e){const t=r.filters.concat([e]);return new qn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function _r(r,e,t){return new qn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function bc(r,e){return to(De(r),De(e))&&r.limitType===e.limitType}function fn(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map((s=>Xa(s))).join(", ")}]`),Ar(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map((s=>jt(s))).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map((s=>jt(s))).join(",")),`Target(${n})`})(De(r))}; limitType=${r.limitType})`}function Nr(r,e){return e.isFoundDocument()&&(function(n,s){const i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):v.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(const i of hn(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(const i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,u){const c=qi(a,o,u);return a.inclusive?c<=0:c<0})(n.startAt,hn(n),s)||n.endAt&&!(function(a,o,u){const c=qi(a,o,u);return a.inclusive?c>=0:c>0})(n.endAt,hn(n),s))})(r,e)}function ks(r){return(e,t)=>{let n=!1;for(const s of hn(r)){const i=Nc(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function Nc(r,e,t){const n=r.field.isKeyField()?v.comparator(e.key,t.key):(function(i,a,o){const u=a.data.field(i),c=o.data.field(i);return u!==null&&c!==null?me(u,c):R(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return R(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cc{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G,O;function Sc(r){switch(r){case p.OK:return R(64938);case p.CANCELLED:case p.UNKNOWN:case p.DEADLINE_EXCEEDED:case p.RESOURCE_EXHAUSTED:case p.INTERNAL:case p.UNAVAILABLE:case p.UNAUTHENTICATED:return!1;case p.INVALID_ARGUMENT:case p.NOT_FOUND:case p.ALREADY_EXISTS:case p.PERMISSION_DENIED:case p.FAILED_PRECONDITION:case p.ABORTED:case p.OUT_OF_RANGE:case p.UNIMPLEMENTED:case p.DATA_LOSS:return!0;default:return R(15467,{code:r})}}function so(r){if(r===void 0)return We("GRPC error has no .code"),p.UNKNOWN;switch(r){case G.OK:return p.OK;case G.CANCELLED:return p.CANCELLED;case G.UNKNOWN:return p.UNKNOWN;case G.DEADLINE_EXCEEDED:return p.DEADLINE_EXCEEDED;case G.RESOURCE_EXHAUSTED:return p.RESOURCE_EXHAUSTED;case G.INTERNAL:return p.INTERNAL;case G.UNAVAILABLE:return p.UNAVAILABLE;case G.UNAUTHENTICATED:return p.UNAUTHENTICATED;case G.INVALID_ARGUMENT:return p.INVALID_ARGUMENT;case G.NOT_FOUND:return p.NOT_FOUND;case G.ALREADY_EXISTS:return p.ALREADY_EXISTS;case G.PERMISSION_DENIED:return p.PERMISSION_DENIED;case G.FAILED_PRECONDITION:return p.FAILED_PRECONDITION;case G.ABORTED:return p.ABORTED;case G.OUT_OF_RANGE:return p.OUT_OF_RANGE;case G.UNIMPLEMENTED:return p.UNIMPLEMENTED;case G.DATA_LOSS:return p.DATA_LOSS;default:return R(39323,{code:r})}}(O=G||(G={}))[O.OK=0]="OK",O[O.CANCELLED=1]="CANCELLED",O[O.UNKNOWN=2]="UNKNOWN",O[O.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",O[O.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",O[O.NOT_FOUND=5]="NOT_FOUND",O[O.ALREADY_EXISTS=6]="ALREADY_EXISTS",O[O.PERMISSION_DENIED=7]="PERMISSION_DENIED",O[O.UNAUTHENTICATED=16]="UNAUTHENTICATED",O[O.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",O[O.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",O[O.ABORTED=10]="ABORTED",O[O.OUT_OF_RANGE=11]="OUT_OF_RANGE",O[O.UNIMPLEMENTED=12]="UNIMPLEMENTED",O[O.INTERNAL=13]="INTERNAL",O[O.UNAVAILABLE=14]="UNAVAILABLE",O[O.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ht(this.inner,((t,n)=>{for(const[s,i]of n)e(s,i)}))}isEmpty(){return Aa(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dc=new q(v.comparator);function he(){return Dc}const io=new q(v.comparator);function kt(...r){let e=io;for(const t of r)e=e.insert(t.key,t);return e}function ao(r){let e=io;return r.forEach(((t,n)=>e=e.insert(t,n.overlayedDocument))),e}function Ye(){return dn()}function oo(){return dn()}function dn(){return new Rt((r=>r.toString()),((r,e)=>r.isEqual(e)))}const kc=new q(v.comparator),Oc=new K(v.comparator);function D(...r){let e=Oc;for(const t of r)e=e.add(t);return e}const Lc=new K(S);function Uc(){return Lc}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mc(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fc=new _t([4294967295,4294967295],0);function ji(r){const e=Mc().encode(r),t=new Uu;return t.update(e),new Uint8Array(t.digest())}function Gi(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new _t([t,n],0),new _t([s,i],0)]}class Os{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new an(`Invalid padding: ${t}`);if(n<0)throw new an(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new an(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new an(`Invalid padding when bitmap length is 0: ${t}`);this.Be=8*e.length-t,this.Le=_t.fromNumber(this.Be)}$e(e,t,n){let s=e.add(t.multiply(_t.fromNumber(n)));return s.compare(Fc)===1&&(s=new _t([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Le).toNumber()}Ue(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.Be===0)return!1;const t=ji(e),[n,s]=Gi(t);for(let i=0;i<this.hashCount;i++){const a=this.$e(n,s,i);if(!this.Ue(a))return!1}return!0}static create(e,t,n){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new Os(i,s,t);return n.forEach((o=>a.insert(o))),a}insert(e){if(this.Be===0)return;const t=ji(e),[n,s]=Gi(t);for(let i=0;i<this.hashCount;i++){const a=this.$e(n,s,i);this.ke(a)}}ke(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class an extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bn{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const s=new Map;return s.set(e,$n.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new Bn(N.min(),s,new q(S),he(),he(),D())}}class $n{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new $n(n,t,D(),D(),D())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr{constructor(e,t,n,s){this.Qe=e,this.removedTargetIds=t,this.key=n,this.qe=s}}class uo{constructor(e,t){this.targetId=e,this.Ke=t}}class co{constructor(e,t,n=$.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}}class Wi{constructor(e){this.targetId=e,this.We=0,this.Ge=Ki(),this.je=$.EMPTY_BYTE_STRING,this.ze=!1,this.He=!0}get current(){return this.ze}get resumeToken(){return this.je}get Je(){return this.We!==0}get Ye(){return this.He}Ze(e){e.approximateByteSize()>0&&(this.He=!0,this.je=e)}Xe(){let e=D(),t=D(),n=D();return this.Ge.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:R(38017,{changeType:i})}})),new $n(this.je,this.ze,e,t,n)}et(){this.He=!1,this.Ge=Ki()}tt(e,t){this.He=!0,this.Ge=this.Ge.insert(e,t)}nt(e){this.He=!0,this.Ge=this.Ge.remove(e)}rt(){this.We+=1}it(){this.We-=1,I(this.We>=0,3241,{We:this.We,targetId:this.targetId})}st(){this.He=!0,this.ze=!0}}const nn="WatchChangeAggregator";class qc{constructor(e){this._t=e,this.ot=new Map,this.ut=he(),this.ct=Hn(),this.lt=he(),this.Et=Hn(),this.ht=new q(S)}Tt(e){for(const t of e.Qe)e.qe&&e.qe.isFoundDocument()?this.Pt(t,e.qe):this.It(t,e.key,e.qe);for(const t of e.removedTargetIds)this.It(t,e.key,e.qe)}Rt(e){this.forEachTarget(e,(t=>{const n=this.ot.get(t);if(n)switch(e.state){case 0:this.At(t)&&n.Ze(e.resumeToken);break;case 1:n.it(),n.Je||n.et(),n.Ze(e.resumeToken);break;case 2:n.it(),n.Je||this.removeTarget(t);break;case 3:this.At(t)&&(n.st(),n.Ze(e.resumeToken));break;case 4:this.At(t)&&(this.Vt(t),n.Ze(e.resumeToken));break;default:R(56790,{state:e.state})}else w(nn,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ot.forEach(((n,s)=>{this.At(s)&&t(s)}))}dt(e){var t;return mt(e)?e.getPipelineSourceType()==="documents"&&((t=e.getPipelineDocuments())==null?void 0:t.length)===1:no(e)}ft(e){const t=e.targetId,n=e.Ke.count,s=this.gt(t);if(s){const i=s.target;if(this.dt(i))if(n===0){const a=new v(mt(i)?L.fromString(i.getPipelineDocuments()[0]):i.path);this.It(t,a,ae.newNoDocument(a,N.min()))}else I(n===1,20013,"Single document existence filter with count: "+n);else{const a=this.yt(t);if(a!==n){const o=this.wt(e),u=o?this.bt(o,e,a):1;if(u!==0){this.Vt(t);const c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.ht=this.ht.insert(t,c)}}}}}wt(e){const t=e.Ke.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t;let a,o;try{a=It(n).toUint8Array()}catch(u){if(u instanceof Pa)return Re("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{o=new Os(a,s,i)}catch(u){return Re(u instanceof an?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return o.Be===0?null:o}bt(e,t,n){return t.Ke.count===n-this.vt(e,t.targetId)?0:2}vt(e,t){const n=this._t.getRemoteKeysForTarget(t);let s=0;return n.forEach((i=>{const a=this._t.xt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.It(t,i,null),s++)})),s}Dt(e){const t=new Map;this.ot.forEach(((i,a)=>{const o=this.gt(a);if(o){if(i.current&&this.dt(o.target)){const u=mt(o.target)?L.fromString(o.target.getPipelineDocuments()[0]):o.target.path,c=new v(u);this.Ct(c).has(a)||this.Ft(a,c)||this.It(a,c,ae.newNoDocument(c,e))}i.Ye&&(t.set(a,i.Xe()),i.et())}}));let n=D();this.Et.forEach(((i,a)=>{let o=!0;a.forEachWhile((u=>{const c=this.gt(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)})),o&&(n=n.add(i))})),this.ut.forEach(((i,a)=>a.setReadTime(e))),this.lt.forEach(((i,a)=>a.setReadTime(e)));const s=new Bn(e,t,this.ht,this.ut,this.lt,n);return this.ut=he(),this.ct=Hn(),this.lt=he(),this.Et=Hn(),this.ht=new q(S),s}Pt(e,t){const n=this.ot.get(e);if(!n||!this.At(e))return void w(nn,`addDocumentToTarget received document for unknown inactive target (${e})`);const s=this.Ft(e,t.key)?2:0;n.tt(t.key,s),mt(this.gt(e).target)&&this.gt(e).target.getPipelineFlavor()!=="exact"?this.lt=this.lt.insert(t.key,t):this.ut=this.ut.insert(t.key,t),this.ct=this.ct.insert(t.key,this.Ct(t.key).add(e)),this.Et=this.Et.insert(t.key,this.Ot(t.key).add(e))}It(e,t,n){const s=this.ot.get(e);s&&this.At(e)?(this.Ft(e,t)?s.tt(t,1):s.nt(t),this.Et=this.Et.insert(t,this.Ot(t).delete(e)),this.Et=this.Et.insert(t,this.Ot(t).add(e)),n&&(mt(this.gt(e).target)&&this.gt(e).target.getPipelineFlavor()!=="exact"?this.lt=this.lt.insert(t,n):this.ut=this.ut.insert(t,n))):w(nn,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ot.delete(e)}yt(e){const t=this.ot.get(e);if(!t)return 0;const n=t.Xe();return this._t.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}rt(e){let t=this.ot.get(e);t||(w(nn,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Wi(e),this.ot.set(e,t)),t.rt()}Ot(e){let t=this.Et.get(e);return t||(t=new K(S),this.Et=this.Et.insert(e,t)),t}Ct(e){let t=this.ct.get(e);return t||(t=new K(S),this.ct=this.ct.insert(e,t)),t}At(e){const t=this.gt(e)!==null;return t||w(nn,"Detected inactive target",e),t}gt(e){const t=this.ot.get(e);return t===void 0||t.Je?null:this._t.Mt(e)}Vt(e){this.ot.set(e,new Wi(e)),this._t.getRemoteKeysForTarget(e).forEach((t=>{this.It(e,t,null)}))}Ft(e,t){return this._t.getRemoteKeysForTarget(e).has(t)}}function Hn(){return new q(v.comparator)}function Ki(){return new q(v.comparator)}const Bc={asc:"ASCENDING",desc:"DESCENDING"},$c={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},zc={and:"AND",or:"OR"};class jc{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function ls(r,e){return r.useProto3Json||Ar(e)?e:{value:e}}function mn(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Ls(r){const e=tt(r);return new U(e.seconds,e.nanos)}function hs(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function rr(r,e){return mn(r,e.toTimestamp())}function ke(r){return I(!!r,49232),N.fromTimestamp(Ls(r))}function Us(r,e){return fs(r,e).canonicalString()}function fs(r,e){const t=(function(s){return new L(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function lo(r){const e=L.fromString(r);return I(_o(e),10190,{key:e.toString()}),e}function gr(r,e){return Us(r.databaseId,e.path)}function Jr(r,e){const t=lo(e);if(t.get(1)!==r.databaseId.projectId)throw new T(p.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new T(p.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new v(fo(t))}function ho(r,e){return Us(r.databaseId,e)}function Gc(r){const e=lo(r);return e.length===4?L.emptyPath():fo(e)}function ds(r){return new L(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function fo(r){return I(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function Qi(r,e,t){return{name:gr(r,e),fields:t.value.mapValue.fields}}function Wc(r,e){let t;if("targetChange"in e){e.targetChange;const n=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:R(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(c,l){return c.useProto3Json?(I(l===void 0||typeof l=="string",58123),$.fromBase64String(l||"")):(I(l===void 0||l instanceof Buffer||l instanceof Uint8Array,16193),$.fromUint8Array(l||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(c){const l=c.code===void 0?p.UNKNOWN:so(c.code);return new T(l,c.message||"")})(a);t=new co(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const s=Jr(r,n.document.name),i=ke(n.document.updateTime),a=n.document.createTime?ke(n.document.createTime):N.min(),o=new ce({mapValue:{fields:n.document.fields}}),u=ae.newFoundDocument(s,i,a,o),c=n.targetIds||[],l=n.removedTargetIds||[];t=new nr(c,l,u.key,u)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const s=Jr(r,n.document),i=n.readTime?ke(n.readTime):N.min(),a=ae.newNoDocument(s,i),o=n.removedTargetIds||[];t=new nr([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const s=Jr(r,n.document),i=n.removedTargetIds||[];t=new nr([],i,s,null)}else{if(!("filter"in e))return R(11601,{Nt:e});{e.filter;const n=e.filter;n.targetId;const{count:s=0,unchangedNames:i}=n,a=new Cc(s,i),o=n.targetId;t=new uo(o,a)}}return t}function Kc(r,e){let t;if(e instanceof Fn)t={update:Qi(r,e.key,e.value)};else if(e instanceof Ss)t={delete:gr(r,e.key)};else if(e instanceof ft)t={update:Qi(r,e.key,e.data),updateMask:rl(e.fieldMask)};else{if(!(e instanceof fc))return R(16599,{Bt:e.type});t={verify:gr(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((n=>(function(i,a){const o=a.transform;if(o instanceof An)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Rn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Pn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof xn)return{fieldPath:a.field.canonicalString(),increment:o.xe};if(o instanceof fr)return{fieldPath:a.field.canonicalString(),minimum:o.xe};if(o instanceof dr)return{fieldPath:a.field.canonicalString(),maximum:o.xe};throw R(20930,{transform:a.transform})})(0,n)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:rr(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:R(27497)})(r,e.precondition)),t}function Qc(r,e){return r&&r.length>0?(I(e!==void 0,14353),r.map((t=>(function(s,i){let a=s.updateTime?ke(s.updateTime):ke(i);return a.isEqual(N.min())&&(a=ke(i)),new cc(a,s.transformResults||[])})(t,e)))):[]}function Hc(r,e){return{documents:[ho(r,e.path)]}}function Yc(r,e){const t={structuredQuery:{}},n=e.path;let s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=ho(r,s);const i=(function(c){if(c.length!==0)return po(Pe.create(c,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const a=(function(c){if(c.length!==0)return c.map((l=>(function(d){return{field:Ot(d.field),direction:el(d.dir)}})(l)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const o=ls(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{Lt:t,parent:s}}function Jc(r){let e=Gc(r.parent);const t=r.structuredQuery,n=t.from?t.from.length:0;let s=null;if(n>0){I(n===1,65062);const l=t.from[0];l.allDescendants?s=l.collectionId:e=e.child(l.collectionId)}let i=[];t.where&&(i=(function(h){const d=mo(h);return d instanceof Pe&&Ya(d)?d.getFilters():[d]})(t.where));let a=[];t.orderBy&&(a=(function(h){return h.map((d=>(function(y){return new pr(Lt(y.field),(function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(y.direction))})(d)))})(t.orderBy));let o=null;t.limit&&(o=(function(h){let d;return d=typeof h=="object"?h.value:h,Ar(d)?null:d})(t.limit));let u=null;t.startAt&&(u=(function(h){const d=!!h.before,g=h.values||[];return new mr(g,d)})(t.startAt));let c=null;return t.endAt&&(c=(function(h){const d=!h.before,g=h.values||[];return new mr(g,d)})(t.endAt)),Rc(e,s,a,i,o,"F",u,c)}function Xc(r,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return R(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Zc(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map((t=>t._toProto(r)))}}}}function mo(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const n=Lt(t.unaryFilter.field);return W.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=Lt(t.unaryFilter.field);return W.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Lt(t.unaryFilter.field);return W.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Lt(t.unaryFilter.field);return W.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return R(61313);default:return R(60726)}})(r):r.fieldFilter!==void 0?(function(t){return W.create(Lt(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return R(58110);default:return R(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Pe.create(t.compositeFilter.filters.map((n=>mo(n))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return R(1026)}})(t.compositeFilter.op))})(r):R(30097,{filter:r})}function el(r){return Bc[r]}function tl(r){return $c[r]}function nl(r){return zc[r]}function Ot(r){return{fieldPath:r.canonicalString()}}function Lt(r){return Ee.fromServerFormat(r.fieldPath)}function po(r){return r instanceof W?(function(t){if(t.op==="=="){if(Z(t.value))return{unaryFilter:{field:Ot(t.field),op:"IS_NAN"}};if(ye(t.value))return{unaryFilter:{field:Ot(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Z(t.value))return{unaryFilter:{field:Ot(t.field),op:"IS_NOT_NAN"}};if(ye(t.value))return{unaryFilter:{field:Ot(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ot(t.field),op:tl(t.op),value:t.value}}})(r):r instanceof Pe?(function(t){const n=t.getFilters().map((s=>po(s)));return n.length===1?n[0]:{compositeFilter:{op:nl(t.op),filters:n}}})(r):R(54877,{filter:r})}function rl(r){const e=[];return r.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function _o(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function go(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Nn(r,e){const t={fields:{}};return e.forEach(((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)})),{mapValue:t}}function yr(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(r){return new jc(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fs{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _e{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new T(p.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new _e($.fromBase64String(e),t)}catch(n){throw new T(p.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new _e($.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){const e={type:_e._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Un(e,_e._jsonSchema)){const t=e.subtype??0;return _e.fromBase64String(e.bytes,t)}}}_e._jsonSchemaVersion="firestore/bytes/1.0",_e._jsonSchema={type:j("string",_e._jsonSchemaVersion),bytes:j("string"),subtype:{...j("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs{constructor(e){this.stringValue=e,this.value=A.fromString(e)}isEqual(e){return!(!this.value.oe()||!e.value.oe())||this.value.compareTo(e.value)===0}toJSON(){return{Ut:{stringValue:this.stringValue}}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new T(p.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ee(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function sl(){return new Sr(Ne)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new T(p.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new T(p.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return S(this._lat,e._lat)||S(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Oe._jsonSchemaVersion}}static fromJSON(e){if(Un(e,Oe._jsonSchema))return new Oe(e.latitude,e.longitude)}}Oe._jsonSchemaVersion="firestore/geoPoint/1.0",Oe._jsonSchema={type:j("string",Oe._jsonSchemaVersion),latitude:j("number"),longitude:j("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fe{constructor(){this.type="MaxKey"}static instance(){return Fe.MAX_KEY_VALUE_INSTANCE||(Fe.MAX_KEY_VALUE_INSTANCE=new Fe),Fe.MAX_KEY_VALUE_INSTANCE}}Fe.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(){this.type="MinKey"}static instance(){return qe.MIN_KEY_VALUE_INSTANCE||(qe.MIN_KEY_VALUE_INSTANCE=new qe),qe.MIN_KEY_VALUE_INSTANCE}}qe.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ie{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}ie.UNAUTHENTICATED=new ie(null),ie.GOOGLE_CREDENTIALS=new ie("google-credentials-uid"),ie.FIRST_PARTY=new ie("first-party-uid"),ie.MOCK_USER=new ie("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ze{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yo{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class il{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(ie.UNAUTHENTICATED)))}shutdown(){}}class al{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class ol{constructor(e){this.kt=e,this.currentUser=ie.UNAUTHENTICATED,this.Qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){I(this.qt===void 0,42304);let n=this.Qt;const s=u=>this.Qt!==n?(n=this.Qt,t(u)):Promise.resolve();let i=new ze;this.qt=()=>{this.Qt++,this.currentUser=this.Kt(),i.resolve(),i=new ze,e.enqueueRetryable((()=>s(this.currentUser)))};const a=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await s(this.currentUser)}))},o=u=>{w("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.qt&&(this.auth.addAuthTokenListener(this.qt),a())};this.kt.onInit((u=>o(u))),setTimeout((()=>{if(!this.auth){const u=this.kt.getImmediate({optional:!0});u?o(u):(w("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ze)}}),0),a()}getToken(){const e=this.Qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((n=>this.Qt!==e?(w("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(I(typeof n.accessToken=="string",31837,{Wt:n}),new yo(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.qt&&this.auth.removeAuthTokenListener(this.qt),this.qt=void 0}Kt(){const e=this.auth&&this.auth.getUid();return I(e===null||typeof e=="string",2055,{Gt:e}),new ie(e)}}class ul{constructor(e,t,n){this.jt=e,this.zt=t,this.Ht=n,this.type="FirstParty",this.user=ie.FIRST_PARTY,this.Jt=new Map}Yt(){return this.Ht?this.Ht():null}get headers(){this.Jt.set("X-Goog-AuthUser",this.jt);const e=this.Yt();return e&&this.Jt.set("Authorization",e),this.zt&&this.Jt.set("X-Goog-Iam-Authorization-Token",this.zt),this.Jt}}class cl{constructor(e,t,n){this.jt=e,this.zt=t,this.Ht=n}getToken(){return Promise.resolve(new ul(this.jt,this.zt,this.Ht))}start(e,t){e.enqueueRetryable((()=>t(ie.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Hi{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class ll{constructor(e,t){this.Zt=t,this.forceRefresh=!1,this.appCheck=null,this.Xt=null,this.en=null,Pu(e)&&e.settings.appCheckToken&&(this.en=e.settings.appCheckToken)}start(e,t){I(this.qt===void 0,3512);const n=i=>{i.error!=null&&w("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.Xt;return this.Xt=i.token,w("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.qt=i=>{e.enqueueRetryable((()=>n(i)))};const s=i=>{w("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.qt&&this.appCheck.addTokenListener(this.qt)};this.Zt.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.Zt.getImmediate({optional:!0});i?s(i):w("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.en)return Promise.resolve(new Hi(this.en));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(I(typeof t.token=="string",44558,{tokenResult:t}),this.Xt=t.token,new Hi(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.qt&&this.appCheck.removeTokenListener(this.qt),this.qt=void 0}}function Eo(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hl{tn(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yi="ConnectivityMonitor";class Ji{constructor(){this.nn=()=>this.rn(),this.sn=()=>this._n(),this.an=[],this.un()}tn(e){this.an.push(e)}shutdown(){window.removeEventListener("online",this.nn),window.removeEventListener("offline",this.sn)}un(){window.addEventListener("online",this.nn),window.addEventListener("offline",this.sn)}rn(){w(Yi,"Network connectivity changed: AVAILABLE");for(const e of this.an)e(0)}_n(){w(Yi,"Network connectivity changed: UNAVAILABLE");for(const e of this.an)e(1)}static cn(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Yn=null;function ms(){return Yn===null?Yn=(function(){return 268435456+Math.round(2147483648*Math.random())})():Yn++,"0x"+Yn.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xr="RestConnection",fl={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class dl{get En(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.hn=t+"://"+e.host,this.Tn=`projects/${n}/databases/${s}`,this.Pn=this.databaseId.database===ar?`project_id=${n}`:`project_id=${n}&database_id=${s}`}In(e,t,n,s,i){const a=ms(),o=this.Rn(e,t.toUriEncodedString());w(Xr,`Sending RPC '${e}' ${a}:`,o,n);const u={"google-cloud-resource-prefix":this.Tn,"x-goog-request-params":this.Pn};this.An(u,s,i);const{host:c}=new URL(o),l=Va(c);return this.Vn(e,o,u,n,l).then((h=>(w(Xr,`Received RPC '${e}' ${a}: `,h),h)),(h=>{throw Re(Xr,`RPC '${e}' ${a} failed with error: `,h,"url: ",o,"request:",n),h}))}dn(e,t,n,s,i,a){return this.In(e,t,n,s,i)}An(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Kt})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),n&&n.headers.forEach(((s,i)=>e[i]=s)),this.databaseInfo._customHeaders)for(const s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}Rn(e,t){const n=fl[e];let s=`${this.hn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ml{constructor(e){this.fn=e.fn,this.mn=e.mn}pn(e){this.gn=e}yn(e){this.wn=e}bn(e){this.Sn=e}onMessage(e){this.xn=e}close(){this.mn()}send(e){this.fn(e)}vn(){this.gn()}Dn(){this.wn()}Cn(e){this.Sn(e)}Fn(e){this.xn(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const se="WebChannelConnection",rn=(r,e,t)=>{r.listen(e,(n=>{try{t(n)}catch(s){setTimeout((()=>{throw s}),0)}}))};class Ft extends dl{constructor(e){super(e),this.On=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Mn(){if(!Ft.Nn){const e=Mu();rn(e,Fu.STAT_EVENT,(t=>{t.stat===Ii.PROXY?w(se,"STAT_EVENT: detected buffering proxy"):t.stat===Ii.NOPROXY&&w(se,"STAT_EVENT: detected no buffering proxy")})),Ft.Nn=!0}}Vn(e,t,n,s,i){const a=ms();return new Promise(((o,u)=>{const c=new qu;c.setWithCredentials(!0),c.listenOnce(Bu.COMPLETE,(()=>{try{switch(c.getLastErrorCode()){case Hr.NO_ERROR:const h=c.getResponseJson();w(se,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(h)),o(h);break;case Hr.TIMEOUT:w(se,`RPC '${e}' ${a} timed out`),u(new T(p.DEADLINE_EXCEEDED,"Request time out"));break;case Hr.HTTP_ERROR:const d=c.getStatus();if(w(se,`RPC '${e}' ${a} failed with status:`,d,"response text:",c.getResponseText()),d>0){let g=c.getResponseJson();Array.isArray(g)&&(g=g[0]);const y=g==null?void 0:g.error;if(y&&y.status&&y.message){const x=(function(k){const M=k.toLowerCase().replace(/_/g,"-");return Object.values(p).indexOf(M)>=0?M:p.UNKNOWN})(y.status);u(new T(x,y.message))}else u(new T(p.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new T(p.UNAVAILABLE,"Connection failed."));break;default:R(9055,{Bn:e,streamId:a,Ln:c.getLastErrorCode(),$n:c.getLastError()})}}finally{w(se,`RPC '${e}' ${a} completed.`)}}));const l=JSON.stringify(s);w(se,`RPC '${e}' ${a} sending request:`,s),c.send(t,"POST",l,n,15)}))}Un(e,t,n){const s=ms(),i=[this.hn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(o.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(o.useFetchStreams=!0),this.An(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;const c=i.join("");w(se,`Creating RPC '${e}' stream ${s}: ${c}`,o);const l=a.createWebChannel(c,o);this.kn(l);let h=!1,d=!1;const g=new ml({fn:y=>{d?w(se,`Not sending because RPC '${e}' stream ${s} is closed:`,y):(h||(w(se,`Opening RPC '${e}' stream ${s} transport.`),l.open(),h=!0),w(se,`RPC '${e}' stream ${s} sending:`,y),l.send(y))},mn:()=>l.close()});return rn(l,Wn.EventType.OPEN,(()=>{d||(w(se,`RPC '${e}' stream ${s} transport opened.`),g.vn())})),rn(l,Wn.EventType.CLOSE,(()=>{d||(d=!0,w(se,`RPC '${e}' stream ${s} transport closed`),g.Cn(),this.Qn(l))})),rn(l,Wn.EventType.ERROR,(y=>{d||(d=!0,Re(se,`RPC '${e}' stream ${s} transport errored. Name:`,y.name,"Message:",y.message),g.Cn(new T(p.UNAVAILABLE,"The operation could not be completed")))})),rn(l,Wn.EventType.MESSAGE,(y=>{var x;if(!d){const V=y.data[0];I(!!V,16349);const k=V,M=(k==null?void 0:k.error)||((x=k[0])==null?void 0:x.error);if(M){w(se,`RPC '${e}' stream ${s} received error:`,M);const re=M.status;let He=(function(Ct){const tn=G[Ct];if(tn!==void 0)return so(tn)})(re),xe=M.message;re==="NOT_FOUND"&&xe.includes("database")&&xe.includes("does not exist")&&xe.includes(this.databaseId.database)&&Re(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),He===void 0&&(He=p.INTERNAL,xe="Unknown error status: "+re+" with message "+M.message),d=!0,g.Cn(new T(He,xe)),l.close()}else w(se,`RPC '${e}' stream ${s} received:`,V),g.Fn(V)}})),Ft.Mn(),setTimeout((()=>{g.Dn()}),0),g}terminate(){this.On.forEach((e=>e.close())),this.On=[]}kn(e){this.On.push(e)}Qn(e){this.On=this.On.filter((t=>t===e))}An(e,t,n){super.An(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return $u()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pl(r){return new Ft(r)}Ft.Nn=!1;class To{constructor(e,t,n=1e3,s=1.5,i=6e4){this.qn=e,this.timerId=t,this.Kn=n,this.Wn=s,this.Gn=i,this.jn=0,this.zn=null,this.Hn=Date.now(),this.reset()}reset(){this.jn=0}Jn(){this.jn=this.Gn}Yn(e){this.cancel();const t=Math.floor(this.jn+this.Zn()),n=Math.max(0,Date.now()-this.Hn),s=Math.max(0,t-n);s>0&&w("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.jn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.zn=this.qn.enqueueAfterDelay(this.timerId,s,(()=>(this.Hn=Date.now(),e()))),this.jn*=this.Wn,this.jn<this.Kn&&(this.jn=this.Kn),this.jn>this.Gn&&(this.jn=this.Gn)}Xn(){this.zn!==null&&(this.zn.skipDelay(),this.zn=null)}cancel(){this.zn!==null&&(this.zn.cancel(),this.zn=null)}Zn(){return(Math.random()-.5)*this.jn}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xi="PersistentStream";class wo{constructor(e,t,n,s,i,a,o,u){this.qn=e,this.er=n,this.tr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=u,this.state=0,this.nr=0,this.rr=null,this.ir=null,this.stream=null,this.sr=0,this._r=new To(e,t)}ar(){return this.state===1||this.state===5||this.ur()}ur(){return this.state===2||this.state===3}start(){this.sr=0,this.state!==4?this.auth():this.cr()}async stop(){this.ar()&&await this.close(0)}lr(){this.state=0,this._r.reset()}Er(){this.ur()&&this.rr===null&&(this.rr=this.qn.enqueueAfterDelay(this.er,6e4,(()=>this.hr())))}Tr(e){this.Pr(),this.stream.send(e)}async hr(){if(this.ur())return this.close(0)}Pr(){this.rr&&(this.rr.cancel(),this.rr=null)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}async close(e,t){this.Pr(),this.Ir(),this._r.cancel(),this.nr++,e!==4?this._r.reset():t&&t.code===p.RESOURCE_EXHAUSTED?(We(t.toString()),We("Using maximum backoff delay to prevent overloading the backend."),this._r.Jn()):t&&t.code===p.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Rr(),this.stream.close(),this.stream=null),this.state=e,await this.listener.bn(t)}Rr(){}auth(){this.state=1;const e=this.Ar(this.nr),t=this.nr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,s])=>{this.nr===t&&this.Vr(n,s)}),(n=>{e((()=>{const s=new T(p.UNKNOWN,"Fetching auth token failed: "+n.message);return this.dr(s)}))}))}Vr(e,t){const n=this.Ar(this.nr);this.stream=this.mr(e,t),this.stream.pn((()=>{n((()=>this.listener.pn()))})),this.stream.yn((()=>{n((()=>(this.state=2,this.ir=this.qn.enqueueAfterDelay(this.tr,1e4,(()=>(this.ur()&&(this.state=3),Promise.resolve()))),this.listener.yn())))})),this.stream.bn((s=>{n((()=>this.dr(s)))})),this.stream.onMessage((s=>{n((()=>++this.sr==1?this.pr(s):this.onNext(s)))}))}cr(){this.state=5,this._r.Yn((async()=>{this.state=0,this.start()}))}dr(e){return w(Xi,`close with error: ${e}`),this.stream=null,this.close(4,e)}Ar(e){return t=>{this.qn.enqueueAndForget((()=>this.nr===e?t():(w(Xi,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class _l extends wo{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}mr(e,t){return this.connection.Un("Listen",e,t)}pr(e){return this.onNext(e)}onNext(e){this._r.reset();const t=Wc(this.serializer,e),n=(function(i){if(!("targetChange"in i))return N.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?N.min():a.readTime?ke(a.readTime):N.min()})(e);return this.listener.gr(t,n)}yr(e){const t={};t.database=ds(this.serializer),t.addTarget=(function(i,a){let o;const u=a.target;if(o=mt(u)?{pipelineQuery:Zc(i,u)}:no(u)?{documents:Hc(i,u)}:{query:Yc(i,u).Lt},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=hs(i,a.resumeToken);const c=ls(i,a.expectedCount);c!==null&&(o.expectedCount=c)}else if(a.snapshotVersion.compareTo(N.min())>0){o.readTime=mn(i,a.snapshotVersion.toTimestamp());const c=ls(i,a.expectedCount);c!==null&&(o.expectedCount=c)}return o})(this.serializer,e);const n=Xc(this.serializer,e);n&&(t.labels=n),this.Tr(t)}wr(e){const t={};t.database=ds(this.serializer),t.removeTarget=e,this.Tr(t)}}class gl extends wo{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get br(){return this.sr>0}start(){this.lastStreamToken=void 0,super.start()}Rr(){this.br&&this.Sr([])}mr(e,t){return this.connection.Un("Write",e,t)}pr(e){return I(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,I(!e.writeResults||e.writeResults.length===0,55816),this.listener.vr()}onNext(e){I(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this._r.reset();const t=Qc(e.writeResults,e.commitTime),n=ke(e.commitTime);return this.listener.Dr(n,t)}Cr(){const e={};e.database=ds(this.serializer),this.Tr(e)}Sr(e){const t={streamToken:this.lastStreamToken,writes:e.map((n=>Kc(this.serializer,n)))};this.Tr(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yl{}class El extends yl{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Fr=!1}Or(){if(this.Fr)throw new T(p.FAILED_PRECONDITION,"The client has already been terminated.")}In(e,t,n,s){return this.Or(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.In(e,fs(t,n),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===p.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new T(p.UNKNOWN,i.toString())}))}dn(e,t,n,s,i){return this.Or(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,o])=>this.connection.dn(e,fs(t,n),s,a,o,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===p.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new T(p.UNKNOWN,a.toString())}))}terminate(){this.Fr=!0,this.connection.terminate()}}function Tl(r,e,t,n){return new El(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wl="ComponentProvider",Zi=new Map;function Il(r,e,t,n,s){return new ec(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,Eo(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ea={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Io=41943040;class le{static withCacheSize(e){return new le(e,le.DEFAULT_COLLECTION_PERCENTILE,le.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}le.DEFAULT_COLLECTION_PERCENTILE=10,le.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,le.DEFAULT=new le(Io,le.DEFAULT_COLLECTION_PERCENTILE,le.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),le.DISABLED=new le(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Mr(n),this.Nr=n=>t.writeSequenceNumber(n))}Mr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.Nr&&this.Nr(e),e}}kr.Br=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vl="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class vl{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qt(r){if(r.code!==p.FAILED_PRECONDITION||r.message!==Vl)throw r;w("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&R(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new _(((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof _?t:_.resolve(t)}catch(t){return _.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):_.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):_.reject(t)}static resolve(e){return new _(((t,n)=>{t(e)}))}static reject(e){return new _(((t,n)=>{n(e)}))}static waitFor(e){return new _(((t,n)=>{let s=0,i=0,a=!1;e.forEach((o=>{++s,o.next((()=>{++i,a&&i===s&&t()}),(u=>n(u)))})),a=!0,i===s&&t()}))}static or(e){let t=_.resolve(!1);for(const n of e)t=t.next((s=>s?_.resolve(s):n()));return t}static forEach(e,t){const n=[];return e.forEach(((s,i)=>{n.push(t.call(this,s,i))})),this.waitFor(n)}static mapArray(e,t){return new _(((n,s)=>{const i=e.length,a=new Array(i);let o=0;for(let u=0;u<i;u++){const c=u;t(e[c]).next((l=>{a[c]=l,++o,o===i&&n(a)}),(l=>s(l)))}}))}static doWhile(e,t){return new _(((n,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):n()};i()}))}}function Al(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Ht(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ta="LruGarbageCollector",Rl=1048576;function na([r,e],[t,n]){const s=S(r,t);return s===0?S(e,n):s}class Pl{constructor(e){this.ai=e,this.buffer=new K(na),this.ui=0}ci(){return++this.ui}li(e){const t=[e,this.ci()];if(this.buffer.size<this.ai)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();na(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class xl{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Ei=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.hi(6e4)}stop(){this.Ei&&(this.Ei.cancel(),this.Ei=null)}get started(){return this.Ei!==null}hi(e){w(ta,`Garbage collection scheduled in ${e}ms`),this.Ei=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ei=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ht(t)?w(ta,"Ignoring IndexedDB error during garbage collection: ",t):await Qt(t)}await this.hi(3e5)}))}}class bl{constructor(e,t){this.Ti=e,this.params=t}calculateTargetCount(e,t){return this.Ti.Pi(e).next((n=>Math.floor(t/100*n)))}nthSequenceNumber(e,t){if(t===0)return _.resolve(kr.Br);const n=new Pl(t);return this.Ti.forEachTarget(e,(s=>n.li(s.sequenceNumber))).next((()=>this.Ti.Ii(e,(s=>n.li(s))))).next((()=>n.maxValue))}removeTargets(e,t,n){return this.Ti.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Ti.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(w("LruGarbageCollector","Garbage collection skipped; disabled"),_.resolve(ea)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(w("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ea):this.Ri(e,t)))}getCacheSize(e){return this.Ti.getCacheSize(e)}Ri(e,t){let n,s,i,a,o,u,c;const l=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((h=>(h>this.params.maximumSequenceNumbersToCollect?(w("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${h}`),s=this.params.maximumSequenceNumbersToCollect):s=h,a=Date.now(),this.nthSequenceNumber(e,s)))).next((h=>(n=h,o=Date.now(),this.removeTargets(e,n,t)))).next((h=>(i=h,u=Date.now(),this.removeOrphanedDocuments(e,n)))).next((h=>(c=Date.now(),St()<=Me.DEBUG&&w("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-l}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(u-o)+`ms
	Removed ${h} documents in `+(c-u)+`ms
Total Duration: ${c-l}ms`),_.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:h}))))}}function Nl(r,e){return new bl(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vo="firestore.googleapis.com",ra=!0;class sa{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new T(p.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Vo,this.ssl=ra}else this.host=e.host,this.ssl=e.ssl??ra;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Io;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Rl)throw new T(p.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Xu("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Eo(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new T(p.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new T(p.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new T(p.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new T(p.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;const i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(const o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}}let Or=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new sa({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new T(p.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new T(p.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new sa(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new il;switch(n.type){case"firstParty":return new cl(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new T(p.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const n=Zi.get(t);n&&(w(wl,"Removing Datastore"),Zi.delete(t),n.terminate())})(this),Promise.resolve()}};function Cl(r,e,t,n={}){var c;r=Ie(r,Or);const s=Va(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},o=`${e}:${t}`;s&&Su(`https://${o}`),i.host!==Vo&&i.host!==o&&Re("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:o,ssl:s,emulatorOptions:n};if(!Du(u,a)&&(r._setSettings(u),n.mockUserToken)){let l,h;if(typeof n.mockUserToken=="string")l=n.mockUserToken,h=ie.MOCK_USER;else{l=ku(n.mockUserToken,(c=r._app)==null?void 0:c.options.projectId);const d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new T(p.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new ie(d)}r._authCredentials=new al(new yo(l,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pt{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new Pt(this.firestore,e,this._query)}}class B{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Xe(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new B(this.firestore,e,this._key)}toJSON(){return{type:B._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Un(t,B._jsonSchema))return new B(e,n||null,new v(L.fromString(t.referencePath)))}}B._jsonSchemaVersion="firestore/documentReference/1.0",B._jsonSchema={type:j("string",B._jsonSchemaVersion),referencePath:j("string")};class Xe extends Pt{constructor(e,t,n){super(e,t,Ds(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new B(this.firestore,null,new v(e))}withConverter(e){return new Xe(this.firestore,e,this._path)}}function Wd(r,e,...t){if(r=Ge(r),Ra("collection","path",e),r instanceof Or){const n=L.fromString(e,...t);return Ri(n),new Xe(r,null,n)}{if(!(r instanceof B||r instanceof Xe))throw new T(p.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(L.fromString(e,...t));return Ri(n),new Xe(r.firestore,null,n)}}function Kd(r,e,...t){if(r=Ge(r),arguments.length===1&&(e=vs.newId()),Ra("doc","path",e),r instanceof Or){const n=L.fromString(e,...t);return Ai(n),new B(r,null,new v(n))}{if(!(r instanceof B||r instanceof Xe))throw new T(p.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(L.fromString(e,...t));return Ai(n),new B(r.firestore,r instanceof Xe?r.converter:null,new v(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fe{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:fe._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Un(e,fe._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new fe(e.vectorValues);throw new T(p.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}fe._jsonSchemaVersion="firestore/vectorValue/1.0",fe._jsonSchema={type:j("string",fe._jsonSchemaVersion),vectorValues:j("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sl=/^__.*__$/;class Dl{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new ft(e,this.data,this.fieldMask,t,this.fieldTransforms):new Fn(e,this.data,t,this.fieldTransforms)}}class vo{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new ft(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Ao(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw R(40011,{dataSource:r})}}class zs{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new zs({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Er(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(Ao(this.dataSource)&&Sl.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class kl{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Cr(e)}createContext(e,t,n,s=!1){return new zs({dataSource:e,methodName:t,targetDoc:n,path:Ee.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function js(r){const e=r._freezeSettings(),t=Cr(r._databaseId);return new kl(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Ol(r,e,t,n,s,i={}){const a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Ws("Data must be an object, but it was:",a,n);const o=Ro(n,a);let u,c;if(i.merge)u=new ge(a.fieldMask),c=a.fieldTransforms;else if(i.mergeFields){const l=[];for(const h of i.mergeFields){const d=Vt(e,h,t);if(!a.contains(d))throw new T(p.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);No(l,d)||l.push(d)}u=new ge(l),c=a.fieldTransforms.filter((h=>u.covers(h.field)))}else u=null,c=a.fieldTransforms;return new Dl(new ce(o),u,c)}class Lr extends Dr{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Lr}}class Gs extends Dr{_toFieldTransform(e){return new oc(e.path,new An)}isEqual(e){return e instanceof Gs}}function Ll(r,e,t,n){const s=r.createContext(1,e,t);Ws("Data must be an object, but it was:",s,n);const i=[],a=ce.empty();ht(n,((u,c)=>{const l=bo(e,u,t);c=Ge(c);const h=s.childContextForFieldPath(l);if(c instanceof Lr)i.push(l);else{const d=it(c,h);d!=null&&(i.push(l),a.set(l,d))}}));const o=new ge(i);return new vo(a,o,s.fieldTransforms)}function Ul(r,e,t,n,s,i){const a=r.createContext(1,e,t),o=[Vt(e,n,t)],u=[s];if(i.length%2!=0)throw new T(p.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let d=0;d<i.length;d+=2)o.push(Vt(e,i[d])),u.push(i[d+1]);const c=[],l=ce.empty();for(let d=o.length-1;d>=0;--d)if(!No(c,o[d])){const g=o[d];let y=u[d];y=Ge(y);const x=a.childContextForFieldPath(g);if(y instanceof Lr)c.push(g);else{const V=it(y,x);V!=null&&(c.push(g),l.set(g,V))}}const h=new ge(c);return new vo(l,h,a.fieldTransforms)}function Ml(r,e,t,n=!1){return it(t,r.createContext(n?4:3,e))}function it(r,e,t){if(xo(r=Ge(r)))return Ws("Unsupported field value:",e,r),Ro(r,e);if(r instanceof Dr)return(function(s,i){if(!Ao(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);const a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){const a=[];let o=0;for(const u of s){let c=it(u,i.childContextForArray(o));c==null&&(c={nullValue:"NULL_VALUE"}),a.push(c),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=Ge(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Pr(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const o=U.fromDate(s);return{timestampValue:mn(i.serializer,o)}}if(s instanceof U){const o=new U(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:mn(i.serializer,o)}}if(Po(s)){const o=U.fromInstant(s),u=new U(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:mn(i.serializer,u)}}if(s instanceof Oe)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof _e)return s.subtype===0?{bytesValue:hs(i.serializer,s._byteString)}:(function(u,c){const l=c.toUint8Array(),h=new Uint8Array(l.length+1);return h[0]=c.subtype,h.set(l,1),{mapValue:{fields:{[Rr]:{bytesValue:hs(u,$.fromUint8Array(h))}}}}})(i.serializer,s);if(s instanceof B){const o=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(o))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Us(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof fe)return(function(u,c){const l=u instanceof fe?u.toArray():u;return{mapValue:{fields:{[Ps]:{stringValue:xs},[Tn]:{arrayValue:{values:l.map((d=>{if(typeof d!="number")throw c.createError("VectorValues must only contain numeric values.");return Ns(c.serializer,d)}))}}}}}})(s,i);if(s instanceof $s)return(function(u){return{mapValue:{fields:{[Je]:{mapValue:{fields:{[or]:{stringValue:u.pattern},[ur]:{stringValue:u.options}}}}}}}})(s);if(s instanceof Ms)return(function(u){return{mapValue:{fields:{[wn]:{stringValue:u.value}}}}})(s);if(s instanceof Bs)return(function(u){return{mapValue:{fields:{[At]:Mt(u.value)}}}})(s);if(s instanceof qs)return(function(u){return{mapValue:{fields:{[nt]:{stringValue:u.stringValue}}}}})(s);if(s instanceof Fs)return(function(u){return{mapValue:{fields:{[pt]:{mapValue:{fields:{[cr]:Mt(u.seconds),[lr]:Mt(u.increment)}}}}}}})(s);if(s instanceof qe)return(function(){return{mapValue:{fields:{[Sa]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Fe)return(function(){return{mapValue:{fields:{[bs]:{nullValue:"NULL_VALUE"}}}}})();if(go(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${vr(s)}`)})(r,e)}function Ro(r,e){const t={};return Aa(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ht(r,((n,s)=>{const i=it(s,e.childContextForField(n));i!=null&&(t[n]=i)})),{mapValue:{fields:t}}}function Po(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;const e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.t=="bigint"}function xo(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof U||r instanceof Oe||r instanceof _e||r instanceof B||r instanceof Dr||r instanceof fe||r instanceof qe||r instanceof Fe||r instanceof Bs||r instanceof qs||r instanceof $s||r instanceof Ms||r instanceof Fs||Po(r)||go(r))}function Ws(r,e,t){if(!xo(t)||!Ln(t)){const n=vr(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Vt(r,e,t){if((e=Ge(e))instanceof Sr)return e._internalPath;if(typeof e=="string")return bo(r,e);throw Er("Field path arguments must be of type string or ",r,!1,void 0,t)}const Fl=new RegExp("[~\\*/\\[\\]]");function bo(r,e,t){if(e.search(Fl)>=0)throw Er(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Sr(...e.split("."))._internalPath}catch{throw Er(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Er(r,e,t,n,s){const i=n&&!n.isEmpty(),a=s!==void 0;let o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${n}`),a&&(u+=` in document ${s}`),u+=")"),new T(p.INVALID_ARGUMENT,o+r+u)}function No(r,e){return r.some((t=>t.isEqual(e)))}function Co(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){const n=ce.empty();for(const s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){const i=this.optionDefinitions[s];if(s in e){const a=e[s];let o;i.nestedOptions&&Ln(a)?o={mapValue:{fields:new oe(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=it(a,t)??void 0),o&&n.set(Ee.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){const s=this._getKnownOptions(t,e);if(n){const i=new Map(Ju(n,((a,o)=>[Ee.fromServerFormat(o),a!==void 0?it(a,e):null])));s.setAll(i)}return s.value.mapValue.fields??{}}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ql(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Ln(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function Qd(){return new Gs("serverTimestamp")}function Bl(r){return new fe(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E(r){let e;return r instanceof dt?r:(e=Ln(r)?Wl(r):r instanceof Array?Kl(r):So(r,void 0),e)}function Zr(r){if(r instanceof dt)return r;if(r instanceof fe)return Cn(r);if(Array.isArray(r))return Cn(Bl(r));throw new Error("Unsupported value: "+typeof r)}function Ur(r){return ss(r)?sr(r):E(r)}class dt{constructor(){this._protoValueType="ProtoValue"}add(e){return new m("add",[this,E(e)],"add")}asBoolean(){if(this instanceof at)return this;if(this instanceof Jt)return new ko(this);if(this instanceof Yt)return new Gl(this);if(this instanceof m)return new Do(this);throw new T("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new m("subtract",[this,E(e)],"subtract")}multiply(e){return new m("multiply",[this,E(e)],"multiply")}divide(e){return new m("divide",[this,E(e)],"divide")}mod(e){return new m("mod",[this,E(e)],"mod")}equal(e){return new m("equal",[this,E(e)],"equal").asBoolean()}notEqual(e){return new m("not_equal",[this,E(e)],"notEqual").asBoolean()}lessThan(e){return new m("less_than",[this,E(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new m("less_than_or_equal",[this,E(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new m("greater_than",[this,E(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new m("greater_than_or_equal",[this,E(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){const n=[e,...t].map((s=>E(s)));return new m("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new m("array_contains",[this,E(e)],"arrayContains").asBoolean()}arrayContainsAll(e){const t=Array.isArray(e)?new on(e.map(E),"arrayContainsAll"):e;return new m("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){const t=Array.isArray(e)?new on(e.map(E),"arrayContainsAny"):e;return new m("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new m("array_reverse",[this])}arrayLength(){return new m("array_length",[this],"arrayLength")}equalAny(e){const t=Array.isArray(e)?new on(e.map(E),"equalAny"):e;return new m("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){const t=Array.isArray(e)?new on(e.map(E),"notEqualAny"):e;return new m("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new m("exists",[this],"exists").asBoolean()}charLength(){return new m("char_length",[this],"charLength")}like(e){return new m("like",[this,E(e)],"like").asBoolean()}regexContains(e){return new m("regex_contains",[this,E(e)],"regexContains").asBoolean()}regexFind(e){return new m("regex_find",[this,E(e)],"regexFind")}regexFindAll(e){return new m("regex_find_all",[this,E(e)],"regexFindAll")}regexMatch(e){return new m("regex_match",[this,E(e)],"regexMatch").asBoolean()}stringContains(e){return new m("string_contains",[this,E(e)],"stringContains").asBoolean()}startsWith(e){return new m("starts_with",[this,E(e)],"startsWith").asBoolean()}endsWith(e){return new m("ends_with",[this,E(e)],"endsWith").asBoolean()}toLower(){return new m("to_lower",[this],"toLower")}toUpper(){return new m("to_upper",[this],"toUpper")}trim(e){const t=[this];return e&&t.push(E(e)),new m("trim",t,"trim")}ltrim(e){const t=[this];return e&&t.push(E(e)),new m("ltrim",t,"ltrim")}rtrim(e){const t=[this];return e&&t.push(E(e)),new m("rtrim",t,"rtrim")}type(){return new m("type",[this])}isType(e){return new m("is_type",[this,Cn(e)],"isType").asBoolean()}stringConcat(e,...t){const n=[e,...t].map(E);return new m("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new m("string_index_of",[this,E(e)],"stringIndexOf")}stringRepeat(e){return new m("string_repeat",[this,E(e)],"stringRepeat")}stringReplaceAll(e,t){return new m("string_replace_all",[this,E(e),E(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new m("string_replace_one",[this,E(e),E(t)],"stringReplaceOne")}concat(e,...t){const n=[e,...t].map(E);return new m("concat",[this,...n],"concat")}reverse(){return new m("reverse",[this],"reverse")}arrayFilter(e,t){return new m("array_filter",[this,E(e),t],"arrayFilter")}arrayTransform(e,t){return new m("array_transform",[this,E(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new m("array_transform",[this,E(e),E(t),n],"arrayTransformWithIndex")}arraySlice(e,t){const n=[this,E(e)];return t!==void 0&&n.push(E(t)),new m("array_slice",n,"arraySlice")}arrayFirst(){return new m("array_first",[this],"arrayFirst")}arrayFirstN(e){return new m("array_first_n",[this,E(e)],"arrayFirstN")}arrayLast(){return new m("array_last",[this],"arrayLast")}arrayLastN(e){return new m("array_last_n",[this,E(e)],"arrayLastN")}arrayMaximum(){return new m("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new m("maximum_n",[this,E(e)],"arrayMaximumN")}arrayMinimum(){return new m("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new m("minimum_n",[this,E(e)],"arrayMinimumN")}arrayIndexOf(e){return new m("array_index_of",[this,E(e),E("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new m("array_index_of",[this,E(e),E("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new m("array_index_of_all",[this,E(e)],"arrayIndexOfAll")}byteLength(){return new m("byte_length",[this],"byteLength")}ceil(){return new m("ceil",[this])}floor(){return new m("floor",[this])}abs(){return new m("abs",[this])}exp(){return new m("exp",[this])}mapGet(e){return new m("map_get",[this,Cn(e)],"mapGet")}mapSet(e,t,...n){const s=[this,E(e),E(t),...n.map(E)];return new m("map_set",s,"mapSet")}mapKeys(){return new m("map_keys",[this],"mapKeys")}mapValues(){return new m("map_values",[this],"mapValues")}mapEntries(){return new m("map_entries",[this],"mapEntries")}getField(e){return new m("get_field",[this,E(e)],"get_field")}count(){return pe._create("count",[this],"count")}sum(){return pe._create("sum",[this],"sum")}average(){return pe._create("average",[this],"average")}minimum(){return pe._create("minimum",[this],"minimum")}maximum(){return pe._create("maximum",[this],"maximum")}first(){return pe._create("first",[this],"first")}last(){return pe._create("last",[this],"last")}arrayAgg(){return pe._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return pe._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return pe._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){const n=[e,...t];return new m("maximum",[this,...n.map(E)],"logicalMaximum")}logicalMinimum(e,...t){const n=[e,...t];return new m("minimum",[this,...n.map(E)],"minimum")}vectorLength(){return new m("vector_length",[this],"vectorLength")}cosineDistance(e){return new m("cosine_distance",[this,Zr(e)],"cosineDistance")}dotProduct(e){return new m("dot_product",[this,Zr(e)],"dotProduct")}euclideanDistance(e){return new m("euclidean_distance",[this,Zr(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new m("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new m("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new m("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new m("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new m("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new m("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new m("timestamp_add",[this,E(e),E(t)],"timestampAdd")}timestampSubtract(e,t){return new m("timestamp_subtract",[this,E(e),E(t)],"timestampSubtract")}timestampDiff(e,t){return new m("timestamp_diff",[this,Ur(e),E(t)],"timestampDiff")}timestampExtract(e,t){const n=[this,E(e)];return t&&n.push(E(t)),new m("timestamp_extract",n,"timestampExtract")}documentId(){return new m("document_id",[this],"documentId")}parent(){return new m("parent",[this],"parent")}substring(e,t){const n=E(e);return new m("substring",t===void 0?[this,n]:[this,n,E(t)],"substring")}arrayGet(e){return new m("array_get",[this,E(e)],"arrayGet")}isError(){return new m("is_error",[this],"isError").asBoolean()}ifError(e){const t=new m("if_error",[this,E(e)],"ifError");return e instanceof at?t.asBoolean():t}isAbsent(){return new m("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new m("map_remove",[this,E(e)],"mapRemove")}mapMerge(e,...t){const n=E(e),s=t.map(E);return new m("map_merge",[this,n,...s],"mapMerge")}pow(e){return new m("pow",[this,E(e)])}trunc(e){return e===void 0?new m("trunc",[this]):new m("trunc",[this,E(e)],"trunc")}round(e){return e===void 0?new m("round",[this]):new m("round",[this,E(e)],"round")}collectionId(){return new m("collection_id",[this])}length(){return new m("length",[this])}ln(){return new m("ln",[this])}sqrt(){return new m("sqrt",[this])}stringReverse(){return new m("string_reverse",[this])}ifAbsent(e){return new m("if_absent",[this,E(e)],"ifAbsent")}ifNull(e){return new m("if_null",[this,E(e)],"ifNull")}coalesce(e,...t){return new m("coalesce",[this,E(e),...t.map(E)],"coalesce")}join(e){return new m("join",[this,E(e)],"join")}log10(){return new m("log10",[this])}arraySum(){return new m("sum",[this])}split(e){return new m("split",[this,E(e)])}timestampTruncate(e,t){const n=[this,E(e)];return t&&n.push(E(t)),new m("timestamp_trunc",n)}ascending(){return Ql(this)}descending(){return Hl(this)}as(e){return new zl(this,e,"as")}}class pe{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){const s=new pe(e,t);return s._methodName=n,s}as(e){return new $l(this,e,"as")}over(e){return new Ks(this.name,this.params,new Lo(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map((t=>t._toProto(e)))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach((t=>t._readUserData(e)))}}class $l{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}}class zl{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class on extends dt{constructor(e,t){super(),this.di=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.di.map((t=>t._toProto(e)))}}}_readUserData(e){this.di.forEach((t=>t._readUserData(e)))}}class Yt extends dt{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new m("geo_distance",[this,E(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function sr(r){return jl(r,"field")}function jl(r,e){return new Yt(typeof r=="string"?Ne===r?sl()._internalPath:Vt("field",r):r._internalPath,e)}class Jt extends dt{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){const t=new Jt(e,void 0);return t._protoValue=e,t}_toProto(e){return I(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,ql(this._protoValue)||(this._protoValue=it(this.value,e))}}function Cn(r,e){return So(r,"constant")}function So(r,e){const t=new Jt(r,e);return typeof r=="boolean"?new ko(t):t}class m extends dt{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new oe({})}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map((n=>n._toProto(e)))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach((t=>t._readUserData(e))),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class at extends dt{get _methodName(){return this._expr._methodName}countIf(){return pe._create("count_if",[this],"countIf")}not(){return new m("not",[this],"not").asBoolean()}conditional(e,t){return new m("conditional",[this,e,t],"conditional")}ifError(e){const t=E(e),n=new m("if_error",[this,t],"ifError");return t instanceof at?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class Do extends at{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class ko extends at{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class Gl extends at{constructor(e){super(),this._expr=e,this.expressionType="Field"}}function Wl(r,e){const t=[];for(const n in r)if(Object.prototype.hasOwnProperty.call(r,n)){const s=r[n];t.push(Cn(n)),t.push(E(s))}return new m("map",t,"map")}function Kl(r){return(function(t,n){return new m("array",t.map((s=>E(s))),n)})(r,"array")}function Ql(r){return new Oo(Ur(r),"ascending","ascending")}function Hl(r){return new Oo(Ur(r),"descending","descending")}class Oo{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:yr(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}function Jn(r){return r instanceof dt}class Lo{constructor(e){this._protoValueType="ProtoValue";const t=e.sort;this.partition=(e.partition??[]).map(Ur),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){const t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map((n=>n._toProto(e)))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map((n=>n._toProto(e)))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach((t=>t._readUserData(e))),this.sort.forEach((t=>t._readUserData(e)));for(const t of[this.documents,this.range]){if(t===void 0)continue;Jn(t.preceding)&&t.preceding._readUserData(e),Jn(t.following)&&t.following._readUserData(e);const n=t.unit;n!==void 0&&Jn(n)&&n._readUserData(e)}}frameToProto(e,t){const n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));const s=t.unit;return s!==void 0&&(n.unit=ss(s)?yr(s):s._toProto(e)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Pr(e,t);if(ss(t))return yr(t);if(Jn(t))return t._toProto(e);throw new T("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}}class Ks{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}over(e){return new Ks(this.name,this.params,new Lo(e),this._methodName??"over")}as(e){return new Yl(this,e,"as")}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map((n=>n._toProto(e)))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){var t;e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach((n=>n._readUserData(e))),(t=this.window)==null||t._readUserData(e)}}class Yl{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}}class Te{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class Uo extends Te{get _name(){return"add_fields"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Nn(e,this.fields)]}}_readUserData(e){super._readUserData(e),ot(this.fields,e)}}class Mo extends Te{get _name(){return"aggregate"}get _optionsUtil(){return new oe({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Nn(e,this.accumulators),Nn(e,this.groups)]}}_readUserData(e){super._readUserData(e),ot(this.groups,e),ot(this.accumulators,e)}}class Fo extends Te{get _name(){return"distinct"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Nn(e,this.groups)]}}_readUserData(e){super._readUserData(e),ot(this.groups,e)}}class Mr extends Te{get _name(){return"collection"}get _optionsUtil(){return new oe({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.pi=Xl(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.pi}]}}_readUserData(e){super._readUserData(e)}}class Fr extends Te{get _name(){return"collection_group"}get _optionsUtil(){return new oe({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class Qs extends Te{get _name(){return"database"}get _optionsUtil(){return new oe({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class Hs extends Te{get _name(){return"documents"}get _optionsUtil(){return new oe({})}constructor(e,t){if(super(t),!e||e.length===0)throw new T(p.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");const n=e.map((i=>i.startsWith("/")?i:"/"+i)),s=new Set(n);if(s.size!==n.length)throw new T(p.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.gi=n,this.yi=s}_toProto(e){return{...super._toProto(e),args:this.gi.map((t=>({referenceValue:t})))}}_readUserData(e){super._readUserData(e)}}class qr extends Te{get _name(){return"where"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),ot(this.condition,e)}}class vt extends Te{get _name(){return"limit"}get _optionsUtil(){return new oe({})}constructor(e,t){I(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Pr(e,this.limit)]}}}class ia extends Te{get _name(){return"offset"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Pr(e,this.offset)]}}}class Jl extends Te{get _name(){return"select"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Nn(e,this.selections)]}}_readUserData(e){super._readUserData(e),ot(this.selections,e)}}class Be extends Te{get _name(){return"sort"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map((t=>t._toProto(e)))}}_readUserData(e){super._readUserData(e),ot(this.orderings,e)}}class Ys extends Te{get _name(){return"replace_with"}get _optionsUtil(){return new oe({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),yr(Ys.bi)]}}_readUserData(e){super._readUserData(e),ot(this.map,e)}}Ys.bi="full_replace";function Xl(r){const e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function ot(r,e){return Co(r)?r._readUserData(e):Array.isArray(r)?r.forEach((t=>t._readUserData(e))):r instanceof Map?r.forEach((t=>t._readUserData(e))):Object.values(r).forEach((t=>t._readUserData(e))),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Ci(e,t){const n=this.userDataReader.createContext(3,e);return Co(t)?t._readUserData(n):Array.isArray(t)?t.forEach((s=>s._readUserData(n))):t.forEach((s=>s._readUserData(n))),t}where(e){const t=this.stages.map((n=>n));return this.Ci("where",e),t.push(new qr(e,{})),new pn(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){const t=this.stages.map((n=>n));return t.push(new vt(e,{})),new pn(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){const n=this.stages.map((s=>s));return"orderings"in e?n.push(new Be(this.Ci("sort",e.orderings),{})):n.push(new Be(this.Ci("sort",[e,...t]),{})),new pn(this._db,this.userDataReader,this._userDataWriter,n)}Fi(e){return{pipeline:{stages:this.stages.map((t=>t._toProto(e)))}}}}// Copyright 2024 Google LLC* @license
class ue{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return Br(this)}getPipelineCollectionGroup(){return Js(this)}getPipelineCollectionId(){return Zl(this)}getPipelineDocuments(){return ps(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach(((s,i)=>{s._name!==Fo.name&&s._name!==Mo.name||(n="keyless"),s._name===Jl.name&&n==="exact"&&(n="augmented"),s._name===Uo.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")})),n})(this)}getPipelineSourceType(){return Ze(this)}}function Ze(r){const e=r.stages[0];return e instanceof Mr||e instanceof Fr||e instanceof Qs||e instanceof Hs?e._name:"unknown"}function Br(r){if(Ze(r)==="collection")return r.stages[0].pi}function Js(r){if(Ze(r)==="collection_group")return r.stages[0].collectionId}function Zl(r){switch(Ze(r)){case"collection":return L.fromString(Br(r)).lastSegment();case"collection_group":return Js(r);default:return}}function ps(r){if(Ze(r)==="documents")return r.stages[0].gi}class f{constructor(e,t){this.type=e,this.value=t}static Oi(){return new f("ERROR",void 0)}static Mi(){return new f("UNSET",void 0)}static Ni(){return new f("NULL",zt)}static newValue(e){return ye(e)?new f("NULL",zt):(function(n){return!!n&&"booleanValue"in n})(e)?new f("BOOLEAN",e):Ce(e)?new f("INT",e):Se(e)?new f("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new f("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new f("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new f("BYTES",e):e.referenceValue?new f("REFERENCE",e):e.geoPointValue?new f("GEO_POINT",e):Gt(e)?new f("ARRAY",e):as(e)?new f("VECTOR",e):gt(e)?new f("MAP",e):new f("ERROR",void 0)}Bi(){return this.type==="ERROR"||this.type==="UNSET"}Li(){return this.type==="NULL"}}function _n(r){if(!r.Bi())return r.value}function qo(r){return r instanceof at?r._expr:r}function b(r){if((r=qo(r))instanceof Yt)return new eh(r);if(r instanceof Jt)return new th(r);if(r instanceof on)return new nh(r);if(r instanceof m){if(r.name==="add")return new ih(r);if(r.name==="subtract")return new ah(r);if(r.name==="multiply")return new oh(r);if(r.name==="divide")return new uh(r);if(r.name==="mod")return new ch(r);if(r.name==="and")return new lh(r);if(r.name==="equal")return new Ih(r);if(r.name==="not_equal")return new Vh(r);if(r.name==="less_than")return new vh(r);if(r.name==="less_than_or_equal")return new Ah(r);if(r.name==="greater_than")return new Rh(r);if(r.name==="greater_than_or_equal")return new Ph(r);if(r.name==="array_concat")return new xh(r);if(r.name==="array_reverse")return new bh(r);if(r.name==="array_contains")return new Nh(r);if(r.name==="array_contains_all")return new Ch(r);if(r.name==="array_contains_any")return new Sh(r);if(r.name==="array_length")return new Dh(r);if(r.name==="array_element")return new kh(r);if(r.name==="equal_any")return new Bo(r);if(r.name==="not_equal_any")return new fh(r);if(r.name==="is_nan")return new dh(r);if(r.name==="is_not_nan")return new mh(r);if(r.name==="is_null")return new ph(r);if(r.name==="is_not_null")return new _h(r);if(r.name==="is_error")return new gh(r);if(r.name==="exists")return new yh(r);if(r.name==="not")return new $r(r);if(r.name==="or")return new hh(r);if(r.name==="xor")return new Xs(r);if(r.name==="conditional")return new Eh(r);if(r.name==="maximum")return new Th(r);if(r.name==="minimum")return new wh(r);if(r.name==="reverse")return new Oh(r);if(r.name==="replace_first")return new Lh(r);if(r.name==="replace_all")return new Uh(r);if(r.name==="char_length")return new Mh(r);if(r.name==="byte_length")return new Fh(r);if(r.name==="like")return new qh(r);if(r.name==="regex_contains")return new Bh(r);if(r.name==="regex_match")return new $h(r);if(r.name==="string_contains")return new zh(r);if(r.name==="starts_with")return new jh(r);if(r.name==="ends_with")return new Gh(r);if(r.name==="to_lower")return new Wh(r);if(r.name==="to_upper")return new Kh(r);if(r.name==="trim")return new Qh(r);if(r.name==="string_concat")return new Hh(r);if(r.name==="map_get")return new Yh(r);if(r.name==="cosine_distance")return new Jh(r);if(r.name==="dot_product")return new Xh(r);if(r.name==="euclidean_distance")return new Zh(r);if(r.name==="vector_length")return new ef(r);if(r.name==="unix_micros_to_timestamp")return new af(r);if(r.name==="timestamp_to_unix_micros")return new cf(r);if(r.name==="unix_millis_to_timestamp")return new of(r);if(r.name==="timestamp_to_unix_millis")return new lf(r);if(r.name==="unix_seconds_to_timestamp")return new uf(r);if(r.name==="timestamp_to_unix_seconds")return new hf(r);if(r.name==="timestamp_add")return new ff(r);if(r.name==="timestamp_subtract")return new df(r)}throw new Error(`Unknown Expr : ${r}`)}class eh{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Ne)return f.newValue({referenceValue:gr(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return f.newValue({timestampValue:rr(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return f.newValue({timestampValue:rr(e.serializer,t.createTime)});const n=t.data.field(this.expr._fieldPath);return n?As(n)?f.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:rr(i.serializer,N.fromTimestamp($t(a)))};if(i.serverTimestampBehavior==="previous"){const o=Mn(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):f.newValue(n):f.Mi()}}class th{constructor(e){this.expr=e}evaluate(e,t){return f.newValue(this.expr._getValue())}}class nh{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.di.map((s=>b(s).evaluate(e,t)));return n.some((s=>s.Bi()))?f.Oi():f.newValue({arrayValue:{values:n.map((s=>s.value))}})}}function ne(r){return Se(r)?Number(r.doubleValue):Number(r.integerValue)}function Le(r){return BigInt(r.integerValue)}const rh=BigInt("0x7fffffffffffffff"),sh=-BigInt("0x8000000000000000");class zn{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length>=2,24778);const n=b(this.expr.params[0]).evaluate(e,t),s=b(this.expr.params[1]).evaluate(e,t);let i=this.$i(n,s);for(const a of this.expr.params.slice(2)){const o=b(a).evaluate(e,t);i=this.$i(i,o)}return i}$i(e,t){if(e.Bi()||t.Bi())return f.Oi();if(e.Li()||t.Li())return f.Ni();const n=e.value,s=t.value;if(!Se(n)&&!Ce(n)||!Se(s)&&!Ce(s))return f.Oi();if(Se(n)||Se(s)){const i=this.Ui(n,s);return i?f.newValue(i):f.Oi()}if(Ce(n)&&Ce(s)){const i=this.ki(n,s);return i===void 0?f.Oi():typeof i=="number"?f.newValue({doubleValue:i}):i<sh||i>rh?f.Oi():f.newValue({integerValue:`${i}`})}return f.Oi()}}function Qe(r,e){return Q(r)!==Q(e)?"TYPE_MISMATCH":Z(r)||Z(e)?"NOT_EQ":ye(r)&&ye(e)?"EQ":ye(r)||ye(e)?"NULL":Gt(r)&&Gt(e)?(function(n,s){var a,o,u;if(((a=n.values)==null?void 0:a.length)!==((o=s.values)==null?void 0:o.length))return"NOT_EQ";let i=!1;for(let c=0;c<(((u=n.values)==null?void 0:u.length)??0);c++){const l=n.values[c],h=s.values[c];switch(Qe(l,h)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:R(44609,{Qi:l,qi:h})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):as(r)&&as(e)||gt(r)&&gt(e)?(function(n,s){const i=n.fields||{},a=s.fields||{};if(wt(i)!==wt(a))return"NOT_EQ";let o=!1;for(const u in i)if(i.hasOwnProperty(u)){if(a[u]===void 0)return"NOT_EQ";switch(Qe(i[u],a[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Ve(n,s,{be:!1,ye:!0,we:!0})})(r,e)?"EQ":"NOT_EQ"}class ih extends zn{ki(e,t){return Le(e)+Le(t)}Ui(e,t){return{doubleValue:ne(e)+ne(t)}}}class ah extends zn{constructor(e){super(e),this.expr=e}ki(e,t){return Le(e)-Le(t)}Ui(e,t){return{doubleValue:ne(e)-ne(t)}}}class oh extends zn{constructor(e){super(e),this.expr=e}ki(e,t){return Le(e)*Le(t)}Ui(e,t){return{doubleValue:ne(e)*ne(t)}}}class uh extends zn{constructor(e){super(e),this.expr=e}ki(e,t){const n=Le(t);if(n!==BigInt(0))return Le(e)/n}Ui(e,t){const n=ne(t);return n===0?{doubleValue:En(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ne(e)/n}}}class ch extends zn{constructor(e){super(e),this.expr=e}ki(e,t){const n=Le(t);if(n!==BigInt(0))return Le(e)%n}Ui(e,t){const n=ne(t);if(n!==0)return{doubleValue:ne(e)%n}}}class lh{constructor(e){this.expr=e}evaluate(e,t){var i;let n=!1,s=!1;for(const a of this.expr.params){const o=b(a).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!((i=o.value)!=null&&i.booleanValue))return f.newValue(X);break;case"NULL":s=!0;break;default:n=!0}}return n?f.Oi():s?f.Ni():f.newValue(de)}}class $r{constructor(e){this.expr=e}evaluate(e,t){var s;I(this.expr.params.length===1,9634);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return f.newValue({booleanValue:!((s=n.value)!=null&&s.booleanValue)});case"NULL":return f.Ni();default:return f.Oi()}}}class hh{constructor(e){this.expr=e}evaluate(e,t){var i;let n=!1,s=!1;for(const a of this.expr.params){const o=b(a).evaluate(e,t);switch(o.type){case"BOOLEAN":if((i=o.value)!=null&&i.booleanValue)return f.newValue(de);break;case"NULL":s=!0;break;default:n=!0}}return n?f.Oi():s?f.Ni():f.newValue(X)}}class Xs{constructor(e){this.expr=e}evaluate(e,t){var i;let n=!1,s=!1;for(const a of this.expr.params){const o=b(a).evaluate(e,t);switch(o.type){case"BOOLEAN":n=Xs.xor(n,!!((i=o.value)!=null&&i.booleanValue));break;case"NULL":s=!0;break;default:return f.Oi()}}return s?f.Ni():f.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}}class Bo{constructor(e){this.expr=e}evaluate(e,t){var a,o;I(this.expr.params.length===2,55094);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return f.Oi()}if(n)return f.Ni();for(const u of((o=(a=i.value)==null?void 0:a.arrayValue)==null?void 0:o.values)??[])switch(ye(s.value)&&ye(u)?"EQ":Qe(s.value,u)){case"EQ":return f.newValue(de);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:R(44608,{value:s.value,candidate:u})}return n?f.Ni():f.newValue(X)}}class fh{constructor(e){this.expr=e}evaluate(e,t){return new $r(new m("not",[new m("equal_any",this.expr.params)])).evaluate(e,t)}}class dh{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===1,23322);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return f.newValue(X);case"DOUBLE":return f.newValue({booleanValue:isNaN(ne(n.value))});case"NULL":return f.Ni();default:return f.Oi()}}}class mh{constructor(e){this.expr=e}evaluate(e,t){return I(this.expr.params.length===1,50406),new $r(new m("not",[new m("is_nan",this.expr.params)])).evaluate(e,t)}}class ph{constructor(e){this.expr=e}evaluate(e,t){switch(I(this.expr.params.length===1,23123),b(this.expr.params[0]).evaluate(e,t).type){case"NULL":return f.newValue(de);case"UNSET":case"ERROR":return f.Oi();default:return f.newValue(X)}}}class _h{constructor(e){this.expr=e}evaluate(e,t){return I(this.expr.params.length===1,23167),new $r(new m("not",[new m("is_null",this.expr.params)])).evaluate(e,t)}}class gh{constructor(e){this.expr=e}evaluate(e,t){return I(this.expr.params.length===1,5228),b(this.expr.params[0]).evaluate(e,t).type==="ERROR"?f.newValue(de):f.newValue(X)}}class yh{constructor(e){this.expr=e}evaluate(e,t){switch(I(this.expr.params.length===1,6877),b(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return f.Oi();case"UNSET":return f.newValue(X);default:return f.newValue(de)}}}class Eh{constructor(e){this.expr=e}evaluate(e,t){var s;I(this.expr.params.length===3,11706);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return(s=n.value)!=null&&s.booleanValue?b(this.expr.params[1]).evaluate(e,t):b(this.expr.params[2]).evaluate(e,t);case"NULL":return b(this.expr.params[2]).evaluate(e,t);default:return f.Oi()}}}class Th{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map((i=>b(i).evaluate(e,t)));let s;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||me(i.value,s.value)>0?i:s}return s===void 0?f.Ni():s}}class wh{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map((i=>b(i).evaluate(e,t)));let s;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||me(i.value,s.value)<0?i:s}return s===void 0?f.Ni():s}}class Xt{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return f.Oi()}const s=b(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return f.Oi()}return this.Ki(n,s)}}class Ih extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){if(e.Li()&&t.Li())return f.newValue(de);if(e.Li()||t.Li()||Z(e.value)||Z(t.value)||Q(e.value)!==Q(t.value))return f.newValue(X);switch(Qe(e.value,t.value)){case"EQ":return f.newValue(de);case"NOT_EQ":return f.newValue(X);case"NULL":return f.Ni();default:R(44615,{left:e,right:t})}}}class Vh extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){switch(Qe(e.value,t.value)){case"EQ":return f.newValue(X);case"NOT_EQ":case"TYPE_MISMATCH":return f.newValue(de);case"NULL":return f.Ni();default:R(44614,{left:e,right:t})}}}class vh extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){return Q(e.value)!==Q(t.value)||Z(e.value)||Z(t.value)?f.newValue(X):f.newValue({booleanValue:me(e.value,t.value)<0})}}class Ah extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){return Q(e.value)!==Q(t.value)||Z(e.value)||Z(t.value)?f.newValue(X):Qe(e.value,t.value)==="EQ"?f.newValue(de):f.newValue({booleanValue:me(e.value,t.value)<0})}}class Rh extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){return Q(e.value)!==Q(t.value)||Z(e.value)||Z(t.value)?f.newValue(X):f.newValue({booleanValue:me(e.value,t.value)>0})}}class Ph extends Xt{constructor(e){super(e),this.expr=e}Ki(e,t){return Q(e.value)!==Q(t.value)||Z(e.value)||Z(t.value)?f.newValue(X):Qe(e.value,t.value)==="EQ"?f.newValue(de):f.newValue({booleanValue:me(e.value,t.value)>0})}}class xh{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class bh{constructor(e){this.expr=e}evaluate(e,t){var s;I(this.expr.params.length===1,216);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return f.Ni();case"ARRAY":{const i=((s=n.value.arrayValue)==null?void 0:s.values)??[];return f.newValue({arrayValue:{values:[...i].reverse()}})}default:return f.Oi()}}}class Nh{constructor(e){this.expr=e}evaluate(e,t){return I(this.expr.params.length===2,52884),new Bo(new m("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}}class Ch{constructor(e){this.expr=e}evaluate(e,t){var u,c,l,h;I(this.expr.params.length===2,1392);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return f.Oi()}if(n)return f.Ni();const a=((c=(u=i.value)==null?void 0:u.arrayValue)==null?void 0:c.values)??[],o=((h=(l=s.value)==null?void 0:l.arrayValue)==null?void 0:h.values)??[];for(const d of a){let g=!1;n=!1;for(const y of o){switch(ye(d)&&ye(y)?"EQ":Qe(d,y)){case"EQ":g=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:R(44613,{value:y,search:d})}if(g)break}if(!g)return f.newValue(X)}return f.newValue(de)}}class Sh{constructor(e){this.expr=e}evaluate(e,t){var u,c,l,h;I(this.expr.params.length===2,2680);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return f.Oi()}if(n)return f.Ni();const a=((c=(u=i.value)==null?void 0:u.arrayValue)==null?void 0:c.values)??[],o=((h=(l=s.value)==null?void 0:l.arrayValue)==null?void 0:h.values)??[];for(const d of o)for(const g of a)switch(ye(d)&&ye(g)?"EQ":Qe(d,g)){case"EQ":return f.newValue(de);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:R(60403,{value:d,search:g})}return n?f.Ni():f.newValue(X)}}class Dh{constructor(e){this.expr=e}evaluate(e,t){var s,i,a;I(this.expr.params.length===1,38605);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return f.Ni();case"ARRAY":return f.newValue({integerValue:`${((a=(i=(s=n.value)==null?void 0:s.arrayValue)==null?void 0:i.values)==null?void 0:a.length)??0}`});default:return f.Oi()}}}class kh{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class Oh{constructor(e){this.expr=e}evaluate(e,t){var s,i;I(this.expr.params.length===1,1508);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return f.Ni();case"BYTES":{const a=(s=n.value)==null?void 0:s.bytesValue;if(typeof a=="string"){const o=$.fromBase64String(a).toUint8Array();return o.reverse(),f.newValue({bytesValue:$.fromUint8Array(o).toBase64()})}return f.newValue({bytesValue:new Uint8Array(a).reverse()})}case"STRING":{const a=(i=n.value)==null?void 0:i.stringValue,o=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(a),u=Array.from(o,(c=>c.segment)).reverse();return f.newValue({stringValue:u.join("")})}default:return f.Oi()}}}class Lh{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class Uh{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class Mh{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===1,19400);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return f.Ni();case"STRING":{const s=(function(a){let o=0;for(let u=0;u<a.length;u++){const c=a.codePointAt(u);if(c===void 0)return;if(c<=65535)if(c>=55296&&c<=57343)if(c<=56319){const l=a.codePointAt(u+1);l!==void 0&&l>=56320&&l<=57343?(o+=1,u++):o+=1}else o+=1;else o+=1;else{if(!(c<=1114111))return;o+=1,u++}}return o})(n.value.stringValue);return s===void 0?f.Oi():f.newValue({integerValue:s})}default:return f.Oi()}}}class Fh{constructor(e){this.expr=e}evaluate(e,t){var s,i;I(this.expr.params.length===1,8486);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{const a=(s=n.value)==null?void 0:s.bytesValue;return typeof a=="string"?f.newValue({integerValue:$.fromBase64String(a).toUint8Array().length}):f.newValue({integerValue:new Uint8Array(a).length})}case"STRING":{const a=(function(u){let c=0;for(let l=0;l<u.length;l++){const h=u.codePointAt(l);if(h===void 0)return;if(h>=55296&&h<=57343){if(!(h<=56319))return;{const d=u.codePointAt(l+1);if(d===void 0||!(d>=56320&&d<=57343))return;c+=4,l++}}else if(h<=127)c+=1;else if(h<=2047)c+=2;else if(h<=65535)c+=3;else{if(!(h<=1114111))return;c+=4,l++}}return c})((i=n.value)==null?void 0:i.stringValue);return a===void 0?f.Oi():f.newValue({integerValue:a})}case"NULL":return f.Ni();default:return f.Oi()}}}class Zt{constructor(e){this.expr=e}evaluate(e,t){var a,o;I(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return f.Oi()}return n?f.Ni():this.Wi((a=s.value)==null?void 0:a.stringValue,(o=i.value)==null?void 0:o.stringValue)}}class qh extends Zt{Wi(e,t){try{const n=(function(a){let o="";for(let u=0;u<a.length;u++){const c=a.charAt(u);switch(c){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+c;break;default:o+=c}}return"^"+o+"$"})(t),s=Is.compile(n);return f.newValue({booleanValue:s.matches(e)})}catch(n){return Re(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),f.Oi()}}}class Bh extends Zt{Wi(e,t){try{const n=Is.compile(t);return f.newValue({booleanValue:n.test(e)})}catch{return Re(`Invalid regex pattern found in regex_contains: ${t}, returning error`),f.Oi()}}}class $h extends Zt{Wi(e,t){try{return f.newValue({booleanValue:Is.compile(t).matches(e)})}catch{return Re(`Invalid regex pattern found in regex_match: ${t}, returning error`),f.Oi()}}}class zh extends Zt{Wi(e,t){return f.newValue({booleanValue:e.includes(t)})}}class jh extends Zt{Wi(e,t){return f.newValue({booleanValue:e.startsWith(t)})}}class Gh extends Zt{Wi(e,t){return f.newValue({booleanValue:e.endsWith(t)})}}class Wh{constructor(e){this.expr=e}evaluate(e,t){var s,i;I(this.expr.params.length===1,29079);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return f.newValue({stringValue:(i=(s=n.value)==null?void 0:s.stringValue)==null?void 0:i.toLowerCase()});case"NULL":return f.Ni();default:return f.Oi()}}}class Kh{constructor(e){this.expr=e}evaluate(e,t){var s,i;I(this.expr.params.length===1,60487);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return f.newValue({stringValue:(i=(s=n.value)==null?void 0:s.stringValue)==null?void 0:i.toUpperCase()});case"NULL":return f.Ni();default:return f.Oi()}}}class Qh{constructor(e){this.expr=e}evaluate(e,t){var s,i;I(this.expr.params.length===1,28544);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return f.newValue({stringValue:(i=(s=n.value)==null?void 0:s.stringValue)==null?void 0:i.trim()});case"NULL":return f.Ni();default:return f.Oi()}}}class Hh{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map((a=>b(a).evaluate(e,t)));let s="",i=!1;for(const a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return f.Oi()}return i?f.Ni():f.newValue({stringValue:s})}}class Yh{constructor(e){this.expr=e}evaluate(e,t){var a,o,u,c;I(this.expr.params.length===2,4483);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return f.Mi();case"MAP":break;default:return f.Oi()}const s=b(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return f.Oi();const i=(c=(o=(a=n.value)==null?void 0:a.mapValue)==null?void 0:o.fields)==null?void 0:c[(u=s.value)==null?void 0:u.stringValue];return i===void 0?f.Mi():f.newValue(i)}}class Zs{constructor(e){this.expr=e}evaluate(e,t){var c,l;I(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return f.Oi()}if(n)return f.Ni();const a=os(s.value),o=os(i.value);if(a===void 0||o===void 0||((c=a.values)==null?void 0:c.length)!==((l=o.values)==null?void 0:l.length))return f.Oi();const u=this.Gi(a,o);return u===void 0||isNaN(u)?f.Oi():f.newValue({doubleValue:u})}}class Jh extends Zs{Gi(e,t){const n=(e==null?void 0:e.values)??[],s=(t==null?void 0:t.values)??[];if(n.length===0)return;let i=0,a=0,o=0;for(let c=0;c<n.length;c++){if(!Ke(n[c])||!Ke(s[c]))return;const l=ne(n[c]),h=ne(s[c]);i+=l*h,a+=l*l,o+=h*h}const u=Math.sqrt(a)*Math.sqrt(o);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}}class Xh extends Zs{Gi(e,t){const n=(e==null?void 0:e.values)??[],s=(t==null?void 0:t.values)??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Ke(n[a])||!Ke(s[a]))return;i+=ne(n[a])*ne(s[a])}return i}}class Zh extends Zs{Gi(e,t){const n=(e==null?void 0:e.values)??[],s=(t==null?void 0:t.values)??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Ke(n[a])||!Ke(s[a]))return;const o=ne(n[a]),u=ne(s[a]);i+=Math.pow(o-u,2)}return Math.sqrt(i)}}class ef{constructor(e){this.expr=e}evaluate(e,t){var s;I(this.expr.params.length===1,39044);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{const i=os(n.value);return f.newValue({integerValue:((s=i==null?void 0:i.values)==null?void 0:s.length)??0})}case"NULL":return f.Ni();default:return f.Oi()}}}const Sn=BigInt(-62135596800),Dn=BigInt(253402300799),Tr=BigInt(1e3),et=BigInt(1e6),tf=Sn*Tr,nf=Dn*Tr+BigInt(999),rf=Sn*et,sf=Dn*et+BigInt(999999);function ei(r){return r>=rf&&r<=sf}function $o(r){return r>=Sn&&r<=Dn}function kn(r,e){const t=BigInt(r);return!(t<Sn||t>Dn)&&!(e<0||e>=1e9)&&(t!==Sn||e===0)&&!(t===Dn&&e>999999999)}function zo(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function ti(r){return BigInt(r.seconds)*et+BigInt(Math.trunc(r.nanoseconds/1e3))}class ni{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return f.Ni();default:return f.Oi()}}}class af extends ni{toTimestamp(e){if(!ei(e))return f.Oi();let t=Number(e/et),n=Number(e%et*BigInt(1e3));const s=zo(t,n);return t=s.seconds,n=s.nanos,kn(t,n)?f.newValue({timestampValue:{seconds:t,nanos:n}}):f.Oi()}}class of extends ni{toTimestamp(e){if(!(function(a){return a>=tf&&a<=nf})(e))return f.Oi();let t=Number(e/Tr),n=Number(e%Tr*BigInt(1e6));const s=zo(t,n);return t=s.seconds,n=s.nanos,kn(t,n)?f.newValue({timestampValue:{seconds:t,nanos:n}}):f.Oi()}}class uf extends ni{toTimestamp(e){if(!$o(e))return f.Oi();const t=Number(e);return f.newValue({timestampValue:{seconds:t,nanos:0}})}}class ri{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);const n=b(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return f.Ni();default:return f.Oi()}const s=Ls(n.value.timestampValue);return kn(s.seconds,s.nanoseconds)?this.ji(s):f.Oi()}}class cf extends ri{ji(e){const t=ti(e);return ei(t)?f.newValue({integerValue:`${t.toString()}`}):f.Oi()}}class lf extends ri{ji(e){const t=ti(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?f.newValue({integerValue:n.toString()}):f.newValue({integerValue:(n-BigInt(1)).toString()})}}class hf extends ri{ji(e){const t=BigInt(e.seconds);return $o(t)?f.newValue({integerValue:t.toString()}):f.Oi()}}class jo{constructor(e){this.expr=e}evaluate(e,t){I(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1;const s=b(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return f.Oi()}const i=b(this.expr.params[1]).evaluate(e,t);let a;switch(i.type){case"STRING":if(a=(function(M){switch(M){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return f.Oi();break;case"NULL":n=!0;break;default:return f.Oi()}const o=b(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return f.Oi()}if(n)return f.Ni();const u=BigInt(o.value.integerValue);let c;try{switch(a){case"microsecond":c=u;break;case"millisecond":c=u*BigInt(1e3);break;case"second":c=u*BigInt(1e6);break;case"minute":c=u*BigInt(6e7);break;case"hour":c=u*BigInt(36e8);break;case"day":c=u*BigInt(864e8);break;default:return f.Oi()}if(a!=="microsecond"&&u!==BigInt(0)&&c/u!==BigInt(this.zi(a)))return f.Oi()}catch(k){return Re(`Error during timestamp arithmetic: ${k}`),f.Oi()}const l=Ls(s.value.timestampValue);if(!kn(l.seconds,l.nanoseconds))return f.Oi();const h=ti(l),d=this.Hi(h,c);if(!ei(d))return f.Oi();const g=Number(d/et),y=d%et,x=Number((y<0?y+et:y)*BigInt(1e3)),V=y<0?g-1:g;return kn(V,x)?f.newValue({timestampValue:{seconds:V,nanos:x}}):f.Oi()}zi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class ff extends jo{Hi(e,t){return e+t}}class df extends jo{Hi(e,t){return e-t}}function On(r){if((r=qo(r))instanceof Yt)return`fld(${r.fieldName})`;if(r instanceof Jt)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof B?`ref(${t.path})`:t instanceof fe?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof m)return`fn(${r.name},[${r.params.map(On).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.di.map(On).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function mf(r){if(r instanceof Uo)return`${r._name}(${Xn(r.fields)})`;if(r instanceof Mo){let e=`${r._name}(${Xn(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Xn(r.groups)})`),e}if(r instanceof Fo)return`${r._name}(${Xn(r.groups)})`;if(r instanceof Mr)return`${r._name}(${r.pi})`;if(r instanceof Fr)return`${r._name}(${r.collectionId})`;if(r instanceof Qs)return`${r._name}()`;if(r instanceof Hs)return`${r._name}(${r.gi.sort()})`;if(r instanceof qr)return`${r._name}(${On(r.condition)})`;if(r instanceof vt)return`${r._name}(${r.limit})`;if(r instanceof Be)return`${r._name}(${(function(t){return t.map((n=>`${On(n.expr)}${n.direction}`)).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Xn(r){return`${Array.from(r.entries()).sort().map((([e,t])=>`${e}=${On(t)}`)).join(",")}`}function je(r){return r.stages.map((e=>mf(e))).join("|")}function Go(r,e){return je(r)===je(e)}function H(r){return r instanceof ue}function aa(r){return H(r)?je(r):fn(r)}function Wo(r){return H(r)?je(r):(function(t){return`${eo(De(t))}|lt:${t.limitType}`})(r)}function zr(r,e){return r instanceof ue&&e instanceof ue?Go(r,e):!(r instanceof ue&&!(e instanceof ue)||!(r instanceof ue)&&e instanceof ue)&&bc(r,e)}function Ko(r){return mt(r)?je(r):eo(r)}function Qo(r,e){return r instanceof ue&&e instanceof ue?Go(r,e):!(r instanceof ue&&!(e instanceof ue)||!(r instanceof ue)&&e instanceof ue)&&to(r,e)}function pf(r,e){const t=(function(s){let i=!1;const a=[];for(const o of s)if(o instanceof Be)if(i=!0,o.orderings.some((u=>u.expr instanceof Yt&&u.expr.fieldName===Ne)))a.push(o);else{const u=o.orderings.map((c=>c));u.push(sr(Ne).ascending()),a.push(new Be(u,{}))}else o instanceof vt&&(i||(a.push(new Be([sr(Ne).ascending()],{})),i=!0)),a.push(o);return i||a.push(new Be([sr(Ne).ascending()],{})),a})(r.stages);if(r.userDataReader){const n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach((s=>s._readUserData(n)))}return new ue(r.userDataReader.serializer,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _f{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&lc(i,e,n[s])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=ln(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=ln(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=oo();return this.mutations.forEach((s=>{const i=e.get(s.key),a=i.overlayedDocument;let o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;const u=Wa(a,o);u!==null&&n.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(N.min())})),n}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),D())}isEqual(e){return this.batchId===e.batchId&&Bt(this.mutations,e.mutations,((t,n)=>Ui(t,n)))&&Bt(this.baseMutations,e.baseMutations,((t,n)=>Ui(t,n)))}}class si{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){I(e.mutations.length===n.length,58842,{Ji:e.mutations.length,Yi:n.length});let s=(function(){return kc})();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new si(e,t,n,s)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ho="";function gf(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=oa(e)),e=yf(r.get(t),e);return oa(e)}function yf(r,e){let t=e;const n=r.length;for(let s=0;s<n;s++){const i=r.charAt(s);switch(i){case"\0":t+="";break;case Ho:t+="";break;default:t+=i}}return t}function oa(r){return r+Ho+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ef{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $e{constructor(e,t,n,s,i=N.min(),a=N.min(),o=$.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=u}withSequenceNumber(e){return new $e(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new $e(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new $e(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new $e(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tf{constructor(e){this.Xi=e}}function wf(r){const e=Jc({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?_r(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class If{constructor(){this.d_=new Vf}addToCollectionParentIndex(e,t){return this.d_.add(t),_.resolve()}getCollectionParents(e,t){return _.resolve(this.d_.getEntries(t))}addFieldIndex(e,t){return _.resolve()}deleteFieldIndex(e,t){return _.resolve()}deleteAllFieldIndexes(e){return _.resolve()}createTargetIndexes(e,t){return _.resolve()}getDocumentsMatchingTarget(e,t){return _.resolve(null)}getIndexType(e,t){return _.resolve(0)}getFieldIndexes(e,t){return _.resolve([])}getNextCollectionGroupToUpdate(e){return _.resolve(null)}getMinOffset(e,t){return _.resolve(st.min())}getMinOffsetFromCollectionGroup(e,t){return _.resolve(st.min())}updateCollectionGroup(e,t,n){return _.resolve()}updateIndexEntries(e,t){return _.resolve()}}class Vf{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new K(L.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new K(L.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ut{constructor(e){this.K_=e}next(){return this.K_+=2,this.K_}static W_(){return new ut(0)}static G_(){return new ut(-1)}}// Copyright 2024 Google LLC* @license
function Yo(r,e){var n;let t=e;for(const s of r.stages)t=Af({serializer:r.serializer,serverTimestampBehavior:(n=r.listenOptions)==null?void 0:n.serverTimestampBehavior},s,t);return t}function jr(r,e){return Yo(r,[e]).length>0}function vf(r,e){return H(r)?jr(r,e):Nr(r,e)}function Af(r,e,t){if(e instanceof Mr)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.pi))})(0,e,t);if(e instanceof qr)return(function(s,i,a){return a.filter((o=>{const u=_n(b(i.condition).evaluate(s,o));return u!==void 0&&Ve(u,de)}))})(r,e,t);if(e instanceof Fr)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId))})(0,e,t);if(e instanceof Qs)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()))})(0,0,t);if(e instanceof Hs)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&i.yi.has(o.key.path.toStringWithLeadingSlash())))})(0,e,t);if(e instanceof vt)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof Be)return(function(s,i,a){const o=i.orderings.map((u=>({eo:b(u.expr),direction:u.direction})));return[...a].sort(((u,c)=>{for(const{eo:l,direction:h}of o){const d=_n(l.evaluate(s,u)),g=_n(l.evaluate(s,c)),y=me(d??zt,g??zt);if(y!==0)return h==="ascending"?y:-y}return 0}))})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function _s(r){const e=(function(n){for(let s=n.stages.length-1;s>=0;s--){const i=n.stages[s];if(i instanceof Be)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(const s of e){const i=_n(b(s.expr).evaluate({serializer:r.serializer},t)),a=_n(b(s.expr).evaluate({serializer:r.serializer},n)),o=me(i||zt,a||zt);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function es(r){for(let e=r.stages.length-1;e>=0;e--){const t=r.stages[e];if(t instanceof vt)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rf{constructor(){this.changes=new Rt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ae.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?_.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pf{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xf{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(n=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(n!==null&&ln(n.mutation,s,ge.empty(),U.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.getLocalViewOfDocuments(e,n,D()).next((()=>n))))}getLocalViewOfDocuments(e,t,n=D()){const s=Ye();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,n).next((i=>{let a=kt();return i.forEach(((o,u)=>{a=a.insert(o,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const n=Ye();return this.populateOverlays(e,n,t).next((()=>this.computeViews(e,t,n,D())))}populateOverlays(e,t,n){const s=[];return n.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((a,o)=>{t.set(a,o)}))}))}computeViews(e,t,n,s){let i=he();const a=dn(),o=(function(){return dn()})();return t.forEach(((u,c)=>{const l=n.get(c.key);s.has(c.key)&&(l===void 0||l.mutation instanceof ft)?i=i.insert(c.key,c):l!==void 0?(a.set(c.key,l.mutation.getFieldMask()),ln(l.mutation,c,l.mutation.getFieldMask(),U.now())):a.set(c.key,ge.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((c,l)=>a.set(c,l))),t.forEach(((c,l)=>o.set(c,new Pf(l,a.get(c)??null)))),o)))}recalculateAndSaveOverlays(e,t){const n=dn();let s=new q(((a,o)=>a-o)),i=D();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const o of a)o.keys().forEach((u=>{const c=t.get(u);if(c===null)return;let l=n.get(u)||ge.empty();l=o.applyToLocalView(c,l),n.set(u,l);const h=(s.get(o.batchId)||D()).add(u);s=s.insert(o.batchId,h)}))})).next((()=>{const a=[],o=s.getReverseIterator();for(;o.hasNext();){const u=o.getNext(),c=u.key,l=u.value,h=oo();l.forEach((d=>{if(!i.has(d)){const g=Wa(t.get(d),n.get(d));g!==null&&h.set(d,g),i=i.add(d)}})),a.push(this.documentOverlayCache.saveOverlays(e,c,h))}return _.waitFor(a)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,t,n,s){return H(t)?this.getDocumentsMatchingPipeline(e,t,n,s):Pc(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):ro(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next((i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):_.resolve(Ye());let o=bn,u=i;return a.next((c=>_.forEach(c,((l,h)=>(o<h.largestBatchId&&(o=h.largestBatchId),i.get(l)?_.resolve():this.remoteDocumentCache.getEntry(e,l).next((d=>{u=u.insert(l,d)}))))).next((()=>this.populateOverlays(e,c,i))).next((()=>this.computeViews(e,u,c,D()))).next((l=>({batchId:o,changes:ao(l)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new v(t)).next((n=>{let s=kt();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){const i=t.collectionGroup;let a=kt();return this.indexManager.getCollectionParents(e,i).next((o=>_.forEach(o,(u=>{const c=(function(h,d){return new qn(d,null,h.explicitOrderBy.slice(),h.filters.slice(),h.limit,h.limitType,h.startAt,h.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,n,s).next((l=>{l.forEach(((h,d)=>{a=a.insert(h,d)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s)))).next((a=>this.retrieveMatchingLocalDocuments(i,a,(o=>Nr(t,o)))))}getDocumentsMatchingPipeline(e,t,n,s){if(Ze(t)==="collection_group"){const i=Js(t);let a=kt();return this.indexManager.getCollectionParents(e,i).next((o=>_.forEach(o,(u=>{const c=(function(h,d){const g=h.stages.map((y=>y instanceof Fr?new Mr(d.canonicalString(),{}):y));return new ue(h.serializer,g)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,c,n,s).next((l=>{l.forEach(((h,d)=>{a=a.insert(h,d)}))}))})).next((()=>a))))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next((a=>{switch(i=a,Ze(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=D();for(const u of ps(t))o=o.add(v.fromPath(u));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new T("invalid-argument",`Invalid pipeline source to execute offline: ${je(t)}`)}})).next((a=>this.retrieveMatchingLocalDocuments(i,a,(o=>jr(t,o)))))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach(((i,a)=>{const o=a.getKey();t.get(o)===null&&(t=t.insert(o,ae.newInvalidDocument(o)))}));let s=kt();return t.forEach(((i,a)=>{const o=e.get(i);o!==void 0&&ln(o.mutation,a,ge.empty(),U.now()),n(a)&&(s=s.insert(i,a))})),s}getOverlaysForPipeline(e,t,n){switch(Ze(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,L.fromString(Br(t)),n);case"collection_group":throw new T("invalid-argument",`Unexpected collection group pipeline: ${je(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,ps(t).map((s=>v.fromPath(s))));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new T("invalid-argument",`Failed to get overlays for pipeline: ${je(t)}`)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bf{constructor(e){this.serializer=e,this.co=new Map,this.lo=new Map}getBundleMetadata(e,t){return _.resolve(this.co.get(t))}saveBundleMetadata(e,t){return this.co.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:ke(s.createTime)}})(t)),_.resolve()}getNamedQuery(e,t){return _.resolve(this.lo.get(t))}saveNamedQuery(e,t){return this.lo.set(t.name,(function(s){return{name:s.name,query:wf(s.bundledQuery),readTime:ke(s.readTime)}})(t)),_.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nf{constructor(){this.overlays=new q(v.comparator),this.Eo=new Map}getOverlay(e,t){return _.resolve(this.overlays.get(t))}getOverlays(e,t){const n=Ye();return _.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}getAllOverlays(e,t){const n=Ye();return this.overlays.forEach(((s,i)=>{i.largestBatchId>t&&n.set(s,i)})),_.resolve(n)}saveOverlays(e,t,n){return n.forEach(((s,i)=>{this.Es(e,t,i)})),_.resolve()}removeOverlaysForBatchId(e,t,n){const s=this.Eo.get(n);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Eo.delete(n)),_.resolve()}getOverlaysForCollection(e,t,n){const s=Ye(),i=t.length+1,a=new v(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){const u=o.getNext().value,c=u.getKey();if(!t.isPrefixOf(c.path))break;c.path.length===i&&u.largestBatchId>n&&s.set(u.getKey(),u)}return _.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new q(((c,l)=>c-l));const a=this.overlays.getIterator();for(;a.hasNext();){const c=a.getNext().value;if(c.getKey().getCollectionGroup()===t&&c.largestBatchId>n){let l=i.get(c.largestBatchId);l===null&&(l=Ye(),i=i.insert(c.largestBatchId,l)),l.set(c.getKey(),c)}}const o=Ye(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((c,l)=>o.set(c,l))),!(o.size()>=s)););return _.resolve(o)}Es(e,t,n){const s=this.overlays.get(n.key);if(s!==null){const a=this.Eo.get(s.largestBatchId).delete(n.key);this.Eo.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Ef(t,n));let i=this.Eo.get(t);i===void 0&&(i=D(),this.Eo.set(t,i)),this.Eo.set(t,i.add(n.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cf{constructor(){this.sessionToken=$.EMPTY_BYTE_STRING}getSessionToken(e){return _.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,_.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ii{constructor(){this.ho=new K(J.To),this.Po=new K(J.Io)}isEmpty(){return this.ho.isEmpty()}addReference(e,t){const n=new J(e,t);this.ho=this.ho.add(n),this.Po=this.Po.add(n)}Ro(e,t){e.forEach((n=>this.addReference(n,t)))}removeReference(e,t){this.Ao(new J(e,t))}Vo(e,t){e.forEach((n=>this.removeReference(n,t)))}fo(e){const t=new v(new L([])),n=new J(t,e),s=new J(t,e+1),i=[];return this.Po.forEachInRange([n,s],(a=>{this.Ao(a),i.push(a.key)})),i}mo(){this.ho.forEach((e=>this.Ao(e)))}Ao(e){this.ho=this.ho.delete(e),this.Po=this.Po.delete(e)}po(e){const t=new v(new L([])),n=new J(t,e),s=new J(t,e+1);let i=D();return this.Po.forEachInRange([n,s],(a=>{i=i.add(a.key)})),i}containsKey(e){const t=new J(e,0),n=this.ho.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class J{constructor(e,t){this.key=e,this.yo=t}static To(e,t){return v.comparator(e.key,t.key)||S(e.yo,t.yo)}static Io(e,t){return S(e.yo,t.yo)||v.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sf{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.rs=1,this.wo=new K(J.To)}checkEmpty(e){return _.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){const i=this.rs;this.rs++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new _f(i,t,n,s);this.mutationQueue.push(a);for(const o of s)this.wo=this.wo.add(new J(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return _.resolve(a)}lookupMutationBatch(e,t){return _.resolve(this.bo(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=this.So(n),i=s<0?0:s;return _.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return _.resolve(this.mutationQueue.length===0?Rs:this.rs-1)}getAllMutationBatches(e){return _.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new J(t,0),s=new J(t,Number.POSITIVE_INFINITY),i=[];return this.wo.forEachInRange([n,s],(a=>{const o=this.bo(a.yo);i.push(o)})),_.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new K(S);return t.forEach((s=>{const i=new J(s,0),a=new J(s,Number.POSITIVE_INFINITY);this.wo.forEachInRange([i,a],(o=>{n=n.add(o.yo)}))})),_.resolve(this.xo(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1;let i=n;v.isDocumentKey(i)||(i=i.child(""));const a=new J(new v(i),0);let o=new K(S);return this.wo.forEachWhile((u=>{const c=u.key.path;return!!n.isPrefixOf(c)&&(c.length===s&&(o=o.add(u.yo)),!0)}),a),_.resolve(this.xo(o))}xo(e){const t=[];return e.forEach((n=>{const s=this.bo(n);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){I(this.vo(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.wo;return _.forEach(t.mutations,(s=>{const i=new J(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.wo=n}))}us(e){}containsKey(e,t){const n=new J(t,0),s=this.wo.firstAfterOrEqual(n);return _.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,_.resolve()}vo(e,t){return this.So(e)}So(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}bo(e){const t=this.So(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Df{constructor(e){this.Do=e,this.docs=(function(){return new q(v.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Do(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return _.resolve(n?n.document.mutableCopy():ae.newInvalidDocument(t))}getEntries(e,t){let n=he();return t.forEach((s=>{const i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():ae.newInvalidDocument(s))})),_.resolve(n)}getAllEntries(e){let t=he();return this.docs.forEach(((n,s)=>{t=t.insert(n,s.document)})),_.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;H(t)?(i=L.fromString(Br(t)),a=l=>jr(t,l)):(i=t.path,a=l=>Nr(t,l));let o=he();const u=new v(i.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(u);for(;c.hasNext();){const{key:l,value:{document:h}}=c.getNext();if(!i.isPrefixOf(l.path))break;l.path.length>i.length+1||vc(Vc(h),n)<=0||(s.has(h.key)||a(h))&&(o=o.insert(h.key,h.mutableCopy()))}return _.resolve(o)}getAllFromCollectionGroup(e,t,n,s){R(9500)}Co(e,t){return _.forEach(this.docs,(n=>t(n)))}newChangeBuffer(e){return new kf(this)}getSize(e){return _.resolve(this.size)}}class kf extends Rf{constructor(e){super(),this.ao=e}applyChanges(e){const t=[];return this.changes.forEach(((n,s)=>{s.isValidDocument()?t.push(this.ao.addEntry(e,s)):this.ao.removeEntry(n)})),_.waitFor(t)}getFromCache(e,t){return this.ao.getEntry(e,t)}getAllFromCache(e,t){return this.ao.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Of{constructor(e){this.persistence=e,this.Fo=new Rt((t=>Ko(t)),Qo),this.lastRemoteSnapshotVersion=N.min(),this.highestTargetId=0,this.Oo=0,this.Mo=new ii,this.targetCount=0,this.No=ut.W_()}forEachTarget(e,t){return this.Fo.forEach(((n,s)=>t(s))),_.resolve()}getLastRemoteSnapshotVersion(e){return _.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return _.resolve(this.Oo)}allocateTargetId(e){return this.highestTargetId=this.No.next(),_.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Oo&&(this.Oo=t),_.resolve()}H_(e){this.Fo.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.No=new ut(t),this.highestTargetId=t),e.sequenceNumber>this.Oo&&(this.Oo=e.sequenceNumber)}addTargetData(e,t){return this.H_(t),this.targetCount+=1,_.resolve()}updateTargetData(e,t){return this.H_(t),_.resolve()}removeTargetData(e,t){return this.Fo.delete(t.target),this.Mo.fo(t.targetId),this.targetCount-=1,_.resolve()}removeTargets(e,t,n){let s=0;const i=[];return this.Fo.forEach(((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Fo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)})),_.waitFor(i).next((()=>s))}getTargetCount(e){return _.resolve(this.targetCount)}getTargetData(e,t){const n=this.Fo.get(t)||null;return _.resolve(n)}addMatchingKeys(e,t,n){return this.Mo.Ro(t,n),_.resolve()}removeMatchingKeys(e,t,n){this.Mo.Vo(t,n);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((a=>{i.push(s.markPotentiallyOrphaned(e,a))})),_.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Mo.fo(t),_.resolve()}getMatchingKeysForTargetId(e,t){const n=this.Mo.po(t);return _.resolve(n)}containsKey(e,t){return _.resolve(this.Mo.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jo{constructor(e,t){this.Bo={},this.overlays={},this.Lo=new kr(0),this.$o=!1,this.$o=!0,this.Uo=new Cf,this.referenceDelegate=e(this),this.ko=new Of(this),this.indexManager=new If,this.remoteDocumentCache=(function(s){return new Df(s)})((n=>this.referenceDelegate.Qo(n))),this.serializer=new Tf(t),this.qo=new bf(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.$o=!1,Promise.resolve()}get started(){return this.$o}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Nf,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Bo[e.toKey()];return n||(n=new Sf(t,this.referenceDelegate),this.Bo[e.toKey()]=n),n}getGlobalsCache(){return this.Uo}getTargetCache(){return this.ko}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.qo}runTransaction(e,t,n){w("MemoryPersistence","Starting transaction:",e);const s=new Lf(this.Lo.next());return this.referenceDelegate.Ko(),n(s).next((i=>this.referenceDelegate.Wo(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Go(e,t){return _.or(Object.values(this.Bo).map((n=>()=>n.containsKey(e,t))))}}class Lf extends vl{constructor(e){super(),this.currentSequenceNumber=e}}class ai{constructor(e){this.persistence=e,this.jo=new ii,this.zo=null}static Ho(e){return new ai(e)}get Jo(){if(this.zo)return this.zo;throw R(60996)}addReference(e,t,n){return this.jo.addReference(n,t),this.Jo.delete(n.toString()),_.resolve()}removeReference(e,t,n){return this.jo.removeReference(n,t),this.Jo.add(n.toString()),_.resolve()}markPotentiallyOrphaned(e,t){return this.Jo.add(t.toString()),_.resolve()}removeTarget(e,t){this.jo.fo(t.targetId).forEach((s=>this.Jo.add(s.toString())));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.Jo.add(i.toString())))})).next((()=>n.removeTargetData(e,t)))}Ko(){this.zo=new Set}Wo(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return _.forEach(this.Jo,(n=>{const s=v.fromPath(n);return this.Yo(e,s).next((i=>{i||t.removeEntry(s,N.min())}))})).next((()=>(this.zo=null,t.apply(e))))}updateLimboDocument(e,t){return this.Yo(e,t).next((n=>{n?this.Jo.delete(t.toString()):this.Jo.add(t.toString())}))}Qo(e){return 0}Yo(e,t){return _.or([()=>_.resolve(this.jo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Go(e,t)])}}class wr{constructor(e,t){this.persistence=e,this.Zo=new Rt((n=>gf(n.path)),((n,s)=>n.isEqual(s))),this.garbageCollector=Nl(this,t)}static Ho(e,t){return new wr(e,t)}Ko(){}Wo(e){return _.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Pi(e){const t=this.Y_(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>t.next((s=>n+s))))}Y_(e){let t=0;return this.Ii(e,(n=>{t++})).next((()=>t))}Ii(e,t){return _.forEach(this.Zo,((n,s)=>this.X_(e,n,s).next((i=>i?_.resolve():t(s)))))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Co(e,(a=>this.X_(e,a,t).next((o=>{o||(n++,i.removeEntry(a,N.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,t){return this.Zo.set(t,e.currentSequenceNumber),_.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Zo.set(n,e.currentSequenceNumber),_.resolve()}removeReference(e,t,n){return this.Zo.set(n,e.currentSequenceNumber),_.resolve()}updateLimboDocument(e,t){return this.Zo.set(t,e.currentSequenceNumber),_.resolve()}Qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=hr(e.data.value)),t}X_(e,t,n){return _.or([()=>this.persistence.Go(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.Zo.get(t);return _.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oi{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.$a=n,this.Ua=s}static ka(e,t){let n=D(),s=D();for(const i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new oi(e,t.fromCache,n,s)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uf(r,e){return v.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mf{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ff{constructor(){this.Qa=!1,this.qa=!1,this.Ka=100,this.Wa=(function(){return Ou()?8:Al(Lu())>0?6:4})()}initialize(e,t){this.Ga=e,this.indexManager=t,this.Qa=!0}getDocumentsMatchingQuery(e,t,n,s){const i={result:null};return this.ja(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.za(e,t,s,n).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;const a=new Mf;return this.Ha(e,t,a).next((o=>{if(i.result=o,this.qa)return this.Ja(e,t,a,o.size)}))})).next((()=>i.result))}Ja(e,t,n,s){return H(t)?_.resolve():n.documentReadCount<this.Ka?(St()<=Me.DEBUG&&w("QueryEngine","SDK will not create cache indexes for query:",fn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Ka,"documents"),_.resolve()):(St()<=Me.DEBUG&&w("QueryEngine","Query:",fn(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Wa*s?(St()<=Me.DEBUG&&w("QueryEngine","The SDK decides to create cache indexes for query:",fn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,De(t))):_.resolve())}ja(e,t){if(H(t))return _.resolve(null);let n=t;if(zi(n))return _.resolve(null);let s=De(n);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(n.limit!==null&&i===1&&(n=_r(n,null,"F"),s=De(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next((a=>{const o=D(...a);return this.Ga.getDocuments(e,o).next((u=>this.indexManager.getMinOffset(e,s).next((c=>{const l=this.Ya(n,u);return this.Za(n,l,o,c.readTime)?this.ja(e,_r(n,null,"F")):this.Xa(e,l,n,c)}))))})))))}za(e,t,n,s){return(H(t)?(function(a){for(const o of a.stages){if(o instanceof vt||o instanceof ia)return!1;if(o instanceof qr){if(o.condition instanceof Do&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Yt&&o.condition._expr.params[0].fieldName===Ne)continue;return!1}}return!0})(t):zi(t))||s.isEqual(N.min())?_.resolve(null):this.Ga.getDocuments(e,n).next((i=>{const a=this.Ya(t,i);return this.Za(t,a,n,s)?_.resolve(null):(St()<=Me.DEBUG&&w("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),aa(t)),this.Xa(e,a,t,Ic(s,bn)).next((o=>o)))}))}Ya(e,t){let n,s;return H(e)?(n=new K(Uf),s=i=>jr(e,i)):(n=new K(ks(e)),s=i=>Nr(e,i)),t.forEach(((i,a)=>{s(a)&&(n=n.add(a))})),n}Za(e,t,n,s){if(H(e))return(function(o){return o.stages.some((u=>u instanceof vt||u instanceof ia))})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ha(e,t,n){return St()<=Me.DEBUG&&w("QueryEngine","Using full collection scan to execute query:",aa(t)),this.Ga.getDocumentsMatchingQuery(e,t,st.min(),n)}Xa(e,t,n,s){return this.Ga.getDocumentsMatchingQuery(e,n,s).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ui="LocalStore",qf=3e8;class Bf{constructor(e,t,n,s){this.persistence=e,this.eu=t,this.serializer=s,this.tu=new q(S),this.nu=new Rt((i=>Ko(i)),Qo),this.ru=new Map,this.iu=e.getRemoteDocumentCache(),this.ko=e.getTargetCache(),this.qo=e.getBundleCache(),this.su(n)}su(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new xf(this.iu,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.iu.setIndexManager(this.indexManager),this.eu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.tu)))}}function $f(r,e,t,n){return new Bf(r,e,t,n)}async function Xo(r,e){const t=C(r);return await t.persistence.runTransaction("Handle user change","readonly",(n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next((i=>(s=i,t.su(e),t.mutationQueue.getAllMutationBatches(n)))).next((i=>{const a=[],o=[];let u=D();for(const c of s){a.push(c.batchId);for(const l of c.mutations)u=u.add(l.key)}for(const c of i){o.push(c.batchId);for(const l of c.mutations)u=u.add(l.key)}return t.localDocuments.getDocuments(n,u).next((c=>({_u:c,removedBatchIds:a,addedBatchIds:o})))}))}))}function zf(r,e){const t=C(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{const s=e.batch.keys(),i=t.iu.newChangeBuffer({trackRemovals:!0});return(function(o,u,c,l){const h=c.batch,d=h.keys();let g=_.resolve();return d.forEach((y=>{g=g.next((()=>l.getEntry(u,y))).next((x=>{const V=c.docVersions.get(y);I(V!==null,48541),x.version.compareTo(V)<0&&(h.applyToRemoteDocument(x,c),x.isValidDocument()&&(x.setReadTime(c.commitVersion),l.addEntry(x)))}))})),g.next((()=>o.mutationQueue.removeMutationBatch(u,h)))})(t,n,e,i).next((()=>i.apply(n))).next((()=>t.mutationQueue.performConsistencyCheck(n))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let u=D();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(u=u.add(o.batch.mutations[c].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(n,s)))}))}function Zo(r){const e=C(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.ko.getLastRemoteSnapshotVersion(t)))}function jf(r,e){const t=C(r),n=e.snapshotVersion;let s=t.tu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const a=t.iu.newChangeBuffer({trackRemovals:!0});s=t.tu;const o=[];e.targetChanges.forEach(((l,h)=>{const d=s.get(h);if(!d)return;o.push(t.ko.removeMatchingKeys(i,l.removedDocuments,h).next((()=>t.ko.addMatchingKeys(i,l.addedDocuments,h))));let g=d.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(h)!==null?g=g.withResumeToken($.EMPTY_BYTE_STRING,N.min()).withLastLimboFreeSnapshotVersion(N.min()):l.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(l.resumeToken,n)),s=s.insert(h,g),(function(x,V,k){return x.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-x.snapshotVersion.toMicroseconds()>=qf?!0:k.addedDocuments.size+k.modifiedDocuments.size+k.removedDocuments.size>0})(d,g,l)&&o.push(t.ko.updateTargetData(i,g))}));let u=he(),c=D();if(e.documentUpdates.forEach((l=>{e.resolvedLimboDocuments.has(l)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,l))})),o.push(Gf(i,a,e.documentUpdates).next((l=>{u=l.ou,c=l.au}))),!n.isEqual(N.min())){const l=t.ko.getLastRemoteSnapshotVersion(i).next((h=>t.ko.setTargetsMetadata(i,i.currentSequenceNumber,n)));o.push(l)}return _.waitFor(o).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,c))).next((()=>u))})).then((i=>(t.tu=s,i)))}function Gf(r,e,t){let n=D(),s=D();return t.forEach((i=>n=n.add(i))),e.getEntries(r,n).next((i=>{let a=he();return t.forEach(((o,u)=>{const c=i.get(o);u.isFoundDocument()!==c.isFoundDocument()&&(s=s.add(o)),u.isNoDocument()&&u.version.isEqual(N.min())?(e.removeEntry(o,u.readTime),a=a.insert(o,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),a=a.insert(o,u)):w(ui,"Ignoring outdated watch update for ",o,". Current version:",c.version," Watch version:",u.version)})),{ou:a,au:s}}))}function Wf(r,e){const t=C(r);return t.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=Rs),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function Kf(r,e){const t=C(r);return t.persistence.runTransaction("Allocate target","readwrite",(n=>{let s;return t.ko.getTargetData(n,e).next((i=>i?(s=i,_.resolve(s)):t.ko.allocateTargetId(n).next((a=>(s=new $e(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.ko.addTargetData(n,s).next((()=>s)))))))})).then((n=>{const s=t.tu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.tu=t.tu.insert(n.targetId,n),t.nu.set(e,n.targetId)),n}))}async function gs(r,e,t){const n=C(r),s=n.tu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,(a=>n.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!Ht(a))throw a;w(ui,`Failed to update sequence numbers for target ${e}: ${a}`)}n.tu=n.tu.remove(e),n.nu.delete(s.target)}function ua(r,e,t){const n=C(r);let s=N.min(),i=D();return n.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,c,l){const h=C(u),d=h.nu.get(l);return d!==void 0?_.resolve(h.tu.get(d)):h.ko.getTargetData(c,l)})(n,a,H(e)?e:De(e)).next((o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.ko.getMatchingKeysForTargetId(a,o.targetId).next((u=>{i=u}))})).next((()=>n.eu.getDocumentsMatchingQuery(a,e,t?s:N.min(),t?i:D()))).next((o=>(Qf(n,o),{documents:o,uu:i})))))}function Qf(r,e){e.forEach(((t,n)=>{const s=n.key.getCollectionGroup(),i=r.ru.get(s)||N.min();n.readTime.compareTo(i)>0&&r.ru.set(s,n.readTime)}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hf{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Pu=0,this.Iu=null,this.Ru=!0}Au(){this.Pu===0&&(this.Vu("Unknown"),this.Iu=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.Iu=null,this.du("Backend didn't respond within 10 seconds."),this.Vu("Offline"),Promise.resolve()))))}fu(e){this.state==="Online"?this.Vu("Unknown"):(this.Pu++,this.Pu>=1&&(this.mu(),this.du(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.Vu("Offline")))}set(e){this.mu(),this.Pu=0,e==="Online"&&(this.Ru=!1),this.Vu(e)}Vu(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}du(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Ru?(We(t),this.Ru=!1):w("OnlineStateTracker",t)}mu(){this.Iu!==null&&(this.Iu.cancel(),this.Iu=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ue="RemoteStore";class Yf{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.pu=[],this.gu=new Map,this.yu=new Map,this.wu=new Map,this.bu=new ut(1e3),this.Su=new ut(1001),this.xu=new Set,this.vu=[],this.Du=i,this.Du.tn((a=>{n.enqueueAndForget((async()=>{xt(this)&&(w(Ue,"Restarting streams for network reachability change."),await(async function(u){const c=C(u);c.xu.add(4),await jn(c),c.Cu.set("Unknown"),c.xu.delete(4),await Gr(c)})(this))}))})),this.Cu=new Hf(n,s)}}async function Gr(r){if(xt(r))for(const e of r.vu)await e(!0)}async function jn(r){for(const e of r.vu)await e(!1)}function ys(r,e){return r.yu.get(e)||void 0}function eu(r,e){const t=C(r),n=ys(t,e.targetId);if(n!==void 0&&t.gu.has(n))return;const s=(function(o,u){const c=ys(o,u);c!==void 0&&o.wu.delete(c);const l=(function(d,g){return g%2!=0?d.Su.next():d.bu.next()})(o,u);return o.yu.set(u,l),o.wu.set(l,u),l})(t,e.targetId);w(Ue,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);const i=new $e(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.gu.set(s,i),fi(t)?hi(t):en(t).ur()&&li(t,i)}function ci(r,e){const t=C(r),n=en(t),s=ys(t,e);w(Ue,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.gu.delete(s),t.yu.delete(e),t.wu.delete(s),n.ur()&&tu(t,s),t.gu.size===0&&(n.ur()?n.Er():xt(t)&&t.Cu.set("Unknown"))}function li(r,e){if(r.Fu.rt(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(N.min())>0){const t=r.wu.get(e.targetId);if(t===void 0)return void w(Ue,"SDK target ID not found for remote ID: "+e.targetId);const n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}en(r).yr(e)}function tu(r,e){r.Fu.rt(e),en(r).wr(e)}function hi(r){r.Fu=new qc({getRemoteKeysForTarget:e=>{const t=r.wu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):D()},Mt:e=>r.gu.get(e)||null,xt:()=>r.datastore.serializer.databaseId}),en(r).start(),r.Cu.Au()}function fi(r){return xt(r)&&!en(r).ar()&&r.gu.size>0}function xt(r){return C(r).xu.size===0}function nu(r){r.Fu=void 0}async function Jf(r){r.Cu.set("Online")}async function Xf(r){r.gu.forEach(((e,t)=>{li(r,e)}))}async function Zf(r,e){nu(r),fi(r)?(r.Cu.fu(e),hi(r)):r.Cu.set("Unknown")}async function ed(r,e,t){if(r.Cu.set("Online"),e instanceof co&&e.state===2&&e.cause)try{await(async function(s,i){const a=i.cause;for(const o of i.targetIds){if(s.gu.has(o)){const u=s.wu.get(o);u!==void 0&&(await s.remoteSyncer.rejectListen(u,a),s.yu.delete(u),s.wu.delete(o)),s.gu.delete(o)}s.Fu.removeTarget(o)}})(r,e)}catch(n){w(Ue,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Ir(r,n)}else if(e instanceof nr?r.Fu.Tt(e):e instanceof uo?r.Fu.ft(e):r.Fu.Rt(e),!t.isEqual(N.min()))try{const n=await Zo(r.localStore);t.compareTo(n)>=0&&await(function(i,a){const o=i.Fu.Dt(a);o.targetChanges.forEach(((c,l)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.gu.get(l);h&&i.gu.set(l,h.withResumeToken(c.resumeToken,a))}})),o.targetMismatches.forEach(((c,l)=>{const h=i.gu.get(c);if(!h)return;i.gu.set(c,h.withResumeToken($.EMPTY_BYTE_STRING,h.snapshotVersion)),tu(i,c);const d=new $e(h.target,c,l,h.sequenceNumber);li(i,d)}));const u=(function(l,h){const d=new Map;h.targetChanges.forEach(((y,x)=>{const V=l.wu.get(x);V!==void 0&&d.set(V,y)}));let g=new q(S);return h.targetMismatches.forEach(((y,x)=>{const V=l.wu.get(y);V!==void 0&&(g=g.insert(V,x))})),new Bn(h.snapshotVersion,d,g,h.documentUpdates,h.augmentedDocumentUpdates,h.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(u)})(r,t)}catch(n){w(Ue,"Failed to raise snapshot:",n),await Ir(r,n)}}async function Ir(r,e,t){if(!Ht(e))throw e;r.xu.add(1),await jn(r),r.Cu.set("Offline"),t||(t=()=>Zo(r.localStore)),r.asyncQueue.enqueueRetryable((async()=>{w(Ue,"Retrying IndexedDB access"),await t(),r.xu.delete(1),await Gr(r)}))}function ru(r,e){return e().catch((t=>Ir(r,t,e)))}async function Wr(r){const e=C(r),t=ct(e);let n=e.pu.length>0?e.pu[e.pu.length-1].batchId:Rs;for(;td(e);)try{const s=await Wf(e.localStore,n);if(s===null){e.pu.length===0&&t.Er();break}n=s.batchId,nd(e,s)}catch(s){await Ir(e,s)}su(e)&&iu(e)}function td(r){return xt(r)&&r.pu.length<10}function nd(r,e){r.pu.push(e);const t=ct(r);t.ur()&&t.br&&t.Sr(e.mutations)}function su(r){return xt(r)&&!ct(r).ar()&&r.pu.length>0}function iu(r){ct(r).start()}async function rd(r){ct(r).Cr()}async function sd(r){const e=ct(r);for(const t of r.pu)e.Sr(t.mutations)}async function id(r,e,t){const n=r.pu.shift(),s=si.from(n,e,t);await ru(r,(()=>r.remoteSyncer.applySuccessfulWrite(s))),await Wr(r)}async function ad(r,e){e&&ct(r).br&&await(async function(n,s){if((function(a){return Sc(a)&&a!==p.ABORTED})(s.code)){const i=n.pu.shift();ct(n).lr(),await ru(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Wr(n)}})(r,e),su(r)&&iu(r)}async function ca(r,e){const t=C(r);t.asyncQueue.verifyOperationInProgress(),w(Ue,"RemoteStore received new credentials");const n=xt(t);t.xu.add(3),await jn(t),n&&t.Cu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.xu.delete(3),await Gr(t)}async function od(r,e){const t=C(r);e?(t.xu.delete(2),await Gr(t)):e||(t.xu.add(2),await jn(t),t.Cu.set("Unknown"))}function en(r){return r.Ou||(r.Ou=(function(t,n,s){const i=C(t);return i.Or(),new _l(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{pn:Jf.bind(null,r),yn:Xf.bind(null,r),bn:Zf.bind(null,r),gr:ed.bind(null,r)}),r.vu.push((async e=>{e?(r.Ou.lr(),fi(r)?hi(r):r.Cu.set("Unknown")):(await r.Ou.stop(),nu(r))}))),r.Ou}function ct(r){return r.Mu||(r.Mu=(function(t,n,s){const i=C(t);return i.Or(),new gl(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{pn:()=>Promise.resolve(),yn:rd.bind(null,r),bn:ad.bind(null,r),vr:sd.bind(null,r),Dr:id.bind(null,r)}),r.vu.push((async e=>{e?(r.Mu.lr(),await Wr(r)):(await r.Mu.stop(),r.pu.length>0&&(w(Ue,`Stopping write stream with ${r.pu.length} pending writes`),r.pu=[]))}))),r.Mu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class au{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Nu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Nu(this.observer.error,e):We("Uncaught Error in snapshot listener:",e.toString()))}Bu(){this.muted=!0}Nu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new ze,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){const a=Date.now()+n,o=new di(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new T(p.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function mi(r,e){if(We("AsyncQueue",`${e}: ${r}`),Ht(r))return new T(p.UNAVAILABLE,`${e}: ${r}`);throw r}class la{constructor(){this.activeTargetIds=Uc()}nc(e){this.activeTargetIds=this.activeTargetIds.add(e)}rc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}tc(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class ud{constructor(){this.kc=new la,this.Qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.kc.nc(e),this.Qc[e]||"not-current"}updateQueryState(e,t,n){this.Qc[e]=t}removeLocalQueryTarget(e){this.kc.rc(e)}isLocalQueryTarget(e){return this.kc.activeTargetIds.has(e)}clearQueryState(e){delete this.Qc[e]}getAllActiveQueryTargets(){return this.kc.activeTargetIds}isActiveQueryTarget(e){return this.kc.activeTargetIds.has(e)}start(){return this.kc=new la,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function ts(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{static emptySet(e){return new yt(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||v.comparator(t.key,n.key):(t,n)=>v.comparator(t.key,n.key),this.keyedMap=kt(),this.sortedSet=new q(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,n)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof yt)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new yt;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ha{constructor(){this.qc=new q(v.comparator)}track(e){const t=e.doc.key,n=this.qc.get(t);n?e.type!==0&&n.type===3?this.qc=this.qc.insert(t,e):e.type===3&&n.type!==1?this.qc=this.qc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.qc=this.qc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.qc=this.qc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.qc=this.qc.remove(t):e.type===1&&n.type===2?this.qc=this.qc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.qc=this.qc.insert(t,{type:2,doc:e.doc}):R(63341,{Nt:e,Kc:n}):this.qc=this.qc.insert(t,e)}Wc(){const e=[];return this.qc.inorderTraversal(((t,n)=>{e.push(n)})),e}}class Wt{constructor(e,t,n,s,i,a,o,u,c){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,t,n,s,i){const a=[];return t.forEach((o=>{a.push({type:0,doc:o})})),new Wt(e,t,yt.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&zr(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cd{constructor(){this.Gc=void 0,this.jc=[]}zc(){return this.jc.some((e=>e.Hc()))}}class ld{constructor(){this.queries=fa(),this.onlineState="Unknown",this.Jc=new Set}terminate(){(function(t,n){const s=C(t),i=s.queries;s.queries=fa(),i.forEach(((a,o)=>{for(const u of o.jc)u.onError(n)}))})(this,new T(p.ABORTED,"Firestore shutting down"))}}function fa(){return new Rt((r=>Wo(r)),zr)}async function ou(r,e){const t=C(r);let n=3;const s=e.query;let i=t.queries.get(s);i?!i.zc()&&e.Hc()&&(n=2):(i=new cd,n=e.Hc()?0:1);try{switch(n){case 0:i.Gc=await t.onListen(s,!0);break;case 1:i.Gc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){const o=mi(a,`Initialization of query '${H(e.query)?je(e.query):fn(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.jc.push(e),e.Yc(t.onlineState),i.Gc&&e.Zc(i.Gc)&&pi(t)}async function uu(r,e){const t=C(r),n=e.query;let s=3;const i=t.queries.get(n);if(i){const a=i.jc.indexOf(e);a>=0&&(i.jc.splice(a,1),i.jc.length===0?s=e.Hc()?0:1:!i.zc()&&e.Hc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function hd(r,e){const t=C(r);let n=!1;for(const s of e){const i=s.query,a=t.queries.get(i);if(a){for(const o of a.jc)o.Zc(s)&&(n=!0);a.Gc=s}}n&&pi(t)}function fd(r,e,t){const n=C(r),s=n.queries.get(e);if(s)for(const i of s.jc)i.onError(t);n.queries.delete(e)}function pi(r){r.Jc.forEach((e=>{e.next()}))}var Es;(function(r){r.Default="default",r.Cache="cache"})(Es||(Es={}));class cu{constructor(e,t,n){this.query=e,this.Xc=t,this.el=!1,this.tl=null,this.onlineState="Unknown",this.options=n||{}}Zc(e){if(!this.options.includeMetadataChanges){const n=[];for(const s of e.docChanges)s.type!==3&&n.push(s);e=new Wt(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.el?this.nl(e)&&(this.Xc.next(e),t=!0):this.rl(e,this.onlineState)&&(this.il(e),t=!0),this.tl=e,t}onError(e){this.Xc.error(e)}Yc(e){this.onlineState=e;let t=!1;return this.tl&&!this.el&&this.rl(this.tl,e)&&(this.il(this.tl),t=!0),t}rl(e,t){if(!e.fromCache||!this.Hc())return!0;const n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}nl(e){if(e.docChanges.length>0)return!0;const t=this.tl&&this.tl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}il(e){e=Wt.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.el=!0,this.Xc.next(e)}Hc(){return this.options.source!==Es.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lu{constructor(e){this.key=e}}class hu{constructor(e){this.key=e}}class dd{constructor(e,t){this.query=e,this.hl=t,this.Tl=null,this.hasCachedResults=!1,this.current=!1,this.Pl=D(),this.mutatedKeys=D(),this.Il=H(e)?_s(e):ks(e),this.Rl=new yt(this.Il)}get Al(){return this.hl}Vl(e,t){const n=t?t.dl:new ha,s=t?t.Rl:this.Rl;let i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1;const[u,c]=this.fl(this.query,s);e.inorderTraversal(((h,d)=>{const g=s.get(h),y=vf(this.query,d)?d:null,x=!!g&&this.mutatedKeys.has(g.key),V=!!y&&(y.hasLocalMutations||this.mutatedKeys.has(y.key)&&y.hasCommittedMutations);let k=!1;g&&y?g.data.isEqual(y.data)?x!==V&&(n.track({type:3,doc:y}),k=!0):this.ml(g,y)||(n.track({type:2,doc:y}),k=!0,(u&&this.Il(y,u)>0||c&&this.Il(y,c)<0)&&(o=!0)):!g&&y?(n.track({type:0,doc:y}),k=!0):g&&!y&&(n.track({type:1,doc:g}),k=!0,(u||c)&&(o=!0)),k&&(y?(a=a.add(y),i=V?i.add(h):i.delete(h)):(a=a.delete(h),i=i.delete(h)))}));const l=this.pl(this.query);if(l)if(H(this.query)){const h=[];a.forEach((y=>h.push(y)));const d=Yo(this.query,h);let g=new yt(_s(this.query));for(const y of d)g=g.add(y);a.forEach((y=>{g.has(y.key)||(i=i.delete(y.key),n.track({type:1,doc:y}))})),a=g}else{const h=this.gl(this.query);for(;a.size>l;){const d=h==="F"?a.last():a.first();a=a.delete(d.key),i=i.delete(d.key),n.track({type:1,doc:d})}}return{Rl:a,dl:n,Za:o,mutatedKeys:i}}pl(e){var t;return H(e)?(t=es(e))==null?void 0:t.limit:e.limit||void 0}gl(e){if(H(e)){const t=es(e);return t&&t.limit<0?"L":"F"}return e.limitType}fl(e,t){var n;if(H(e)){const s=(n=es(e))==null?void 0:n.limit;return[t.size===s?t.last():null,null]}return[e.limitType==="F"&&t.size===this.pl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.pl(this.query)?t.first():null]}ml(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){const i=this.Rl;this.Rl=e.Rl,this.mutatedKeys=e.mutatedKeys;const a=e.dl.Wc();a.sort(((l,h)=>(function(g,y){const x=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return R(20277,{Nt:V})}};return x(g)-x(y)})(l.type,h.type)||this.Il(l.doc,h.doc))),this.yl(n),s=s??!1;const o=t&&!s?this.wl():[],u=this.Pl.size===0&&this.current&&!s?1:0,c=u!==this.Tl;return this.Tl=u,a.length!==0||c?{snapshot:new Wt(this.query,e.Rl,i,a,e.mutatedKeys,u===0,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),bl:o}:{bl:o}}Yc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Rl:this.Rl,dl:new ha,mutatedKeys:this.mutatedKeys,Za:!1},!1)):{bl:[]}}Sl(e){return!this.hl.has(e)&&!!this.Rl.has(e)&&!this.Rl.get(e).hasLocalMutations}yl(e){e&&(e.addedDocuments.forEach((t=>this.hl=this.hl.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.hl=this.hl.delete(t))),this.current=e.current)}wl(){if(!this.current)return[];const e=this.Pl;this.Pl=D(),this.Rl.forEach((n=>{this.Sl(n.key)&&(this.Pl=this.Pl.add(n.key))}));const t=[];return e.forEach((n=>{this.Pl.has(n)||t.push(new hu(n))})),this.Pl.forEach((n=>{e.has(n)||t.push(new lu(n))})),t}xl(e){this.hl=e.uu,this.Pl=D();const t=this.Vl(e.documents);return this.applyChanges(t,!0)}vl(){return Wt.fromInitialDocuments(this.query,this.Rl,this.mutatedKeys,this.Tl===0,this.hasCachedResults)}}const _i="SyncEngine";class md{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class pd{constructor(e){this.key=e,this.Dl=!1}}class _d{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Cl={},this.Fl=new Rt((o=>Wo(o)),zr),this.Ol=new Map,this.Ml=new Set,this.Nl=new q(v.comparator),this.Bl=new Map,this.Ll=new ii,this.$l={},this.Ul=new Map,this.kl=ut.G_(),this.onlineState="Unknown",this.Ql=void 0}get isPrimaryClient(){return this.Ql===!0}}async function gd(r,e,t=!0){const n=gu(r);let s;const i=n.Fl.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.vl()):s=await fu(n,e,t,!0),s}async function yd(r,e){const t=gu(r);await fu(t,e,!0,!1)}async function fu(r,e,t,n){const s=await Kf(r.localStore,H(e)?e:De(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t);let o;return n&&(o=await Ed(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&eu(r.remoteStore,s),o}async function Ed(r,e,t,n,s){r.ql=(h,d,g)=>(async function(x,V,k,M){let re=V.view.Vl(k);re.Za&&(re=await ua(x.localStore,V.query,!1).then((({documents:Ct})=>V.view.Vl(Ct,re))));const He=M&&M.targetChanges.get(V.targetId),xe=M&&M.targetMismatches.get(V.targetId)!=null,Nt=V.view.applyChanges(re,x.isPrimaryClient,He,xe);return ma(x,V.targetId,Nt.bl),Nt.snapshot})(r,h,d,g);const i=await ua(r.localStore,e,!0),a=new dd(e,i.uu),o=a.Vl(i.documents),u=$n.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),c=a.applyChanges(o,r.isPrimaryClient,u);ma(r,t,c.bl);const l=new md(e,t,a);return r.Fl.set(e,l),r.Ol.has(t)?r.Ol.get(t).push(e):r.Ol.set(t,[e]),c.snapshot}async function Td(r,e,t){const n=C(r),s=n.Fl.get(e),i=n.Ol.get(s.targetId);if(i.length>1)return n.Ol.set(s.targetId,i.filter((a=>!zr(a,e)))),void n.Fl.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await gs(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),t&&ci(n.remoteStore,s.targetId),Ts(n,s.targetId)})).catch(Qt)):(Ts(n,s.targetId),await gs(n.localStore,s.targetId,!0))}async function wd(r,e){const t=C(r),n=t.Fl.get(e),s=t.Ol.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),ci(t.remoteStore,n.targetId))}async function Id(r,e,t){const n=bd(r);try{const s=await(function(a,o){const u=C(a),c=U.now(),l=o.reduce(((g,y)=>g.add(y.key)),D());let h,d;return u.persistence.runTransaction("Locally write mutations","readwrite",(g=>{let y=he(),x=D();return u.iu.getEntries(g,l).next((V=>{y=V,y.forEach(((k,M)=>{M.isValidDocument()||(x=x.add(k))}))})).next((()=>u.localDocuments.getOverlayedDocuments(g,y))).next((V=>{h=V;const k=[];for(const M of o){const re=hc(M,h.get(M.key).overlayedDocument);re!=null&&k.push(new ft(M.key,re,Ba(re.value.mapValue),Ae.exists(!0)))}return u.mutationQueue.addMutationBatch(g,c,k,o)})).next((V=>{d=V;const k=V.applyToLocalDocumentSet(h,x);return u.documentOverlayCache.saveOverlays(g,V.batchId,k)}))})).then((()=>({batchId:d.batchId,changes:ao(h)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,u){let c=a.$l[a.currentUser.toKey()];c||(c=new q(S)),c=c.insert(o,u),a.$l[a.currentUser.toKey()]=c})(n,s.batchId,t),await Gn(n,s.changes),await Wr(n.remoteStore)}catch(s){const i=mi(s,"Failed to persist write");t.reject(i)}}async function du(r,e){const t=C(r);try{const n=await jf(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const a=t.Bl.get(i);a&&(I(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Dl=!0:s.modifiedDocuments.size>0?I(a.Dl,14607):s.removedDocuments.size>0&&(I(a.Dl,42227),a.Dl=!1))})),await Gn(t,n,e)}catch(n){await Qt(n)}}function da(r,e,t){const n=C(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const s=[];n.Fl.forEach(((i,a)=>{const o=a.view.Yc(e);o.snapshot&&s.push(o.snapshot)})),(function(a,o){const u=C(a);u.onlineState=o;let c=!1;u.queries.forEach(((l,h)=>{for(const d of h.jc)d.Yc(o)&&(c=!0)})),c&&pi(u)})(n.eventManager,e),s.length&&n.Cl.gr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function Vd(r,e,t){const n=C(r);n.sharedClientState.updateQueryState(e,"rejected",t);const s=n.Bl.get(e),i=s&&s.key;if(i){let a=new q(v.comparator);a=a.insert(i,ae.newNoDocument(i,N.min()));const o=D().add(i),u=new Bn(N.min(),new Map,new q(S),a,he(),o);await du(n,u),n.Nl=n.Nl.remove(i),n.Bl.delete(e),gi(n)}else await gs(n.localStore,e,!1).then((()=>Ts(n,e,t))).catch(Qt)}async function vd(r,e){const t=C(r),n=e.batch.batchId;try{const s=await zf(t.localStore,e);pu(t,n,null),mu(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Gn(t,s)}catch(s){await Qt(s)}}async function Ad(r,e,t){const n=C(r);try{const s=await(function(a,o){const u=C(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let l;return u.mutationQueue.lookupMutationBatch(c,o).next((h=>(I(h!==null,37113),l=h.keys(),u.mutationQueue.removeMutationBatch(c,h)))).next((()=>u.mutationQueue.performConsistencyCheck(c))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(c,l,o))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,l))).next((()=>u.localDocuments.getDocuments(c,l)))}))})(n.localStore,e);pu(n,e,t),mu(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Gn(n,s)}catch(s){await Qt(s)}}function mu(r,e){(r.Ul.get(e)||[]).forEach((t=>{t.resolve()})),r.Ul.delete(e)}function pu(r,e,t){const n=C(r);let s=n.$l[n.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.$l[n.currentUser.toKey()]=s}}function Ts(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const n of r.Ol.get(e))r.Fl.delete(n),t&&r.Cl.Kl(n,t);r.Ol.delete(e),r.isPrimaryClient&&r.Ll.fo(e).forEach((n=>{r.Ll.containsKey(n)||_u(r,n)}))}function _u(r,e){r.Ml.delete(e.path.canonicalString());const t=r.Nl.get(e);t!==null&&(ci(r.remoteStore,t),r.Nl=r.Nl.remove(e),r.Bl.delete(t),gi(r))}function ma(r,e,t){for(const n of t)n instanceof lu?(r.Ll.addReference(n.key,e),Rd(r,n)):n instanceof hu?(w(_i,"Document no longer in limbo: "+n.key),r.Ll.removeReference(n.key,e),r.Ll.containsKey(n.key)||_u(r,n.key)):R(19791,{Wl:n})}function Rd(r,e){const t=e.key,n=t.path.canonicalString();r.Nl.get(t)||r.Ml.has(n)||(w(_i,"New document in limbo: "+t),r.Ml.add(n),gi(r))}function gi(r){for(;r.Ml.size>0&&r.Nl.size<r.maxConcurrentLimboResolutions;){const e=r.Ml.values().next().value;r.Ml.delete(e);const t=new v(L.fromString(e)),n=r.kl.next();r.Bl.set(n,new pd(t)),r.Nl=r.Nl.insert(t,n),eu(r.remoteStore,new $e(De(Ds(t.path)),n,"TargetPurposeLimboResolution",kr.Br))}}async function Gn(r,e,t){const n=C(r),s=[],i=[],a=[];n.Fl.isEmpty()||(n.Fl.forEach(((o,u)=>{a.push(n.ql(u,e,t).then((c=>{var l;if((c||t)&&n.isPrimaryClient){const h=c?!c.fromCache:(l=t==null?void 0:t.targetChanges.get(u.targetId))==null?void 0:l.current;n.sharedClientState.updateQueryState(u.targetId,h?"current":"not-current")}if(c){s.push(c);const h=oi.ka(u.targetId,c);i.push(h)}})))})),await Promise.all(a),n.Cl.gr(s),await(async function(u,c){const l=C(u);try{await l.persistence.runTransaction("notifyLocalViewChanges","readwrite",(h=>_.forEach(c,(d=>_.forEach(d.$a,(g=>l.persistence.referenceDelegate.addReference(h,d.targetId,g))).next((()=>_.forEach(d.Ua,(g=>l.persistence.referenceDelegate.removeReference(h,d.targetId,g)))))))))}catch(h){if(!Ht(h))throw h;w(ui,"Failed to update sequence numbers: "+h)}for(const h of c){const d=h.targetId;if(!h.fromCache){const g=l.tu.get(d),y=g.snapshotVersion,x=g.withLastLimboFreeSnapshotVersion(y);l.tu=l.tu.insert(d,x)}}})(n.localStore,i))}async function Pd(r,e){const t=C(r);if(!t.currentUser.isEqual(e)){w(_i,"User change. New user:",e.toKey());const n=await Xo(t.localStore,e);t.currentUser=e,(function(i,a){i.Ul.forEach((o=>{o.forEach((u=>{u.reject(new T(p.CANCELLED,a))}))})),i.Ul.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Gn(t,n._u)}}function xd(r,e){const t=C(r),n=t.Bl.get(e);if(n&&n.Dl)return D().add(n.key);{let s=D();const i=t.Ol.get(e);if(!i)return s;for(const a of i??[]){const o=t.Fl.get(a);s=s.unionWith(o.view.Al)}return s}}function gu(r){const e=C(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=du.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=xd.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Vd.bind(null,e),e.Cl.gr=hd.bind(null,e.eventManager),e.Cl.Kl=fd.bind(null,e.eventManager),e}function bd(r){const e=C(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=vd.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Ad.bind(null,e),e}class Vr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Cr(e.databaseInfo.databaseId),this.sharedClientState=this.jl(e),this.persistence=this.zl(e),await this.persistence.start(),this.localStore=this.Hl(e),this.gcScheduler=this.Jl(e,this.localStore),this.indexBackfillerScheduler=this.Yl(e,this.localStore)}Jl(e,t){return null}Yl(e,t){return null}Hl(e){return $f(this.persistence,new Ff,e.initialUser,this.serializer)}zl(e){return new Jo(ai.Ho,this.serializer)}jl(e){return new ud}async terminate(){var e,t;(e=this.gcScheduler)==null||e.stop(),(t=this.indexBackfillerScheduler)==null||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Vr.provider={build:()=>new Vr};class Nd extends Vr{constructor(e){super(),this.cacheSizeBytes=e}Jl(e,t){I(this.persistence.referenceDelegate instanceof wr,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new xl(n,e.asyncQueue,t)}zl(e){const t=this.cacheSizeBytes!==void 0?le.withCacheSize(this.cacheSizeBytes):le.DEFAULT;return new Jo((n=>wr.Ho(n,t)),this.serializer)}}class ws{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>da(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Pd.bind(null,this.syncEngine),await od(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new ld})()}createDatastore(e){const t=Cr(e.databaseInfo.databaseId),n=pl(e.databaseInfo);return Tl(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new Yf(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,(t=>da(this.syncEngine,t,0)),(function(){return Ji.cn()?new Ji:new hl})())}createSyncEngine(e,t){return(function(s,i,a,o,u,c,l){const h=new _d(s,i,a,o,u,c);return l&&(h.Ql=!0),h})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=C(s);w(Ue,"RemoteStore shutting down."),i.xu.add(5),await jn(i),i.Du.shutdown(),i.Cu.set("Unknown")})(this.remoteStore),(e=this.datastore)==null||e.terminate(),(t=this.eventManager)==null||t.terminate()}}ws.provider={build:()=>new ws};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lt="FirestoreClient";class Cd{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=ie.UNAUTHENTICATED,this.clientId=vs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async a=>{w(lt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(n,(a=>(w(lt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new ze;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=mi(t,"Failed to shutdown persistence");e.reject(n)}})),e.promise}}async function ns(r,e){r.asyncQueue.verifyOperationInProgress(),w(lt,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener((async s=>{n.isEqual(s)||(await Xo(e.localStore,s),n=s)})),e.persistence.setDatabaseDeletedListener((()=>r.terminate())),r._offlineComponents=e}async function pa(r,e){r.asyncQueue.verifyOperationInProgress();const t=await Sd(r);w(lt,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener((n=>ca(e.remoteStore,n))),r.setAppCheckTokenChangeListener(((n,s)=>ca(e.remoteStore,s))),r._onlineComponents=e}async function Sd(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){w(lt,"Using user provided OfflineComponentProvider");try{await ns(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===p.FAILED_PRECONDITION||s.code===p.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Re("Error using user provided cache. Falling back to memory cache: "+t),await ns(r,new Vr)}}else w(lt,"Using default OfflineComponentProvider"),await ns(r,new Nd(void 0));return r._offlineComponents}async function yu(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(w(lt,"Using user provided OnlineComponentProvider"),await pa(r,r._uninitializedComponentsProvider._online)):(w(lt,"Using default OnlineComponentProvider"),await pa(r,new ws))),r._onlineComponents}function Dd(r){return yu(r).then((e=>e.syncEngine))}async function Eu(r){const e=await yu(r),t=e.eventManager;return t.onListen=gd.bind(null,e.syncEngine),t.onUnlisten=Td.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=yd.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=wd.bind(null,e.syncEngine),t}function Tu(r,e,t={}){const n=new ze;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,o,u,c){const l=new au({next:d=>{l.Bu(),a.enqueueAndForget((()=>uu(i,h)));const g=d.docs.has(o);!g&&d.fromCache?c.reject(new T(p.UNAVAILABLE,"Failed to get document because the client is offline.")):g&&d.fromCache&&u&&u.source==="server"?c.reject(new T(p.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(d)},error:d=>c.reject(d)}),h=new cu(Ds(o.path),l,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ou(i,h)})(await Eu(r),r.asyncQueue,e,t,n))),n.promise}function kd(r,e,t={}){const n=new ze;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,o,u,c){const l=new au({next:d=>{l.Bu(),a.enqueueAndForget((()=>uu(i,h))),d.fromCache&&u.source==="server"?c.reject(new T(p.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(d)},error:d=>c.reject(d)}),h=new cu(o instanceof pn?pf(o):o,l,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ou(i,h)})(await Eu(r),r.asyncQueue,e,t,n))),n.promise}function Od(r,e){const t=new ze;return r.asyncQueue.enqueueAndForget((async()=>Id(await Dd(r),e,t))),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wu=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new B(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Ld(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const t=this._document.data.field(Vt("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Ld=class extends wu{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ud{convertValue(e,t="none"){switch(Q(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(rt(e))return this.convertToInt32Value(e.mapValue);if(ve(e))return this.convertToDecimal128Value(e.mapValue)}return z(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(It(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Fe.instance();case 1:return qe.instance();default:throw R(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return ht(e,((s,i)=>{n[s]=this.convertValue(i,t)})),n}convertVectorValue(e){var n,s,i;const t=(i=(s=(n=e.fields)==null?void 0:n[Tn].arrayValue)==null?void 0:s.values)==null?void 0:i.map((a=>z(a.doubleValue)));return new fe(t)}convertToBsonObjectId(e){var n,s;const t=((s=(n=e.fields)==null?void 0:n[wn])==null?void 0:s.stringValue)??"";return new Ms(t)}convertToBytesWithSubtype(e){var o;const t=(o=e.fields)==null?void 0:o[Rr],n=t==null?void 0:t.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");const s=It(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");const i=s[0],a=s.slice(1);return new _e($.fromUint8Array(a),i)}convertToBsonTimestamp(e){var i,a,o,u,c,l,h;const t=(i=e.fields)==null?void 0:i[pt],n=Number((u=(o=(a=t==null?void 0:t.mapValue)==null?void 0:a.fields)==null?void 0:o[cr])==null?void 0:u.integerValue),s=Number((h=(l=(c=t==null?void 0:t.mapValue)==null?void 0:c.fields)==null?void 0:l[lr])==null?void 0:h.integerValue);return new Fs(n,s)}convertToRegexValue(e){var s,i,a,o,u,c,l,h,d,g;const t=((u=(o=(a=(i=(s=e.fields)==null?void 0:s[Je])==null?void 0:i.mapValue)==null?void 0:a.fields)==null?void 0:o[or])==null?void 0:u.stringValue)??"",n=((g=(d=(h=(l=(c=e.fields)==null?void 0:c[Je])==null?void 0:l.mapValue)==null?void 0:h.fields)==null?void 0:d[ur])==null?void 0:g.stringValue)??"";return new $s(t,n)}convertToInt32Value(e){var n,s;const t=Number((s=(n=e.fields)==null?void 0:n[At])==null?void 0:s.integerValue);return new Bs(t)}convertToDecimal128Value(e){var n,s;const t=((s=(n=e.fields)==null?void 0:n[nt])==null?void 0:s.stringValue)??"";return new qs(t)}convertGeoPoint(e){return new Oe(z(e.latitude),z(e.longitude))}convertArray(e,t){return(e.values||[]).map((n=>this.convertValue(n,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Mn(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp($t(e));default:return null}}convertTimestamp(e){const t=tt(e);return new U(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=L.fromString(e);I(_o(n),9688,{name:e});const s=new yn(n.get(1),n.get(3)),i=new v(n.popFirst(5));return s.isEqual(t)||We(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Md(r,e,t){let n;return n=r?r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _a="AsyncQueue";class ga{constructor(e=Promise.resolve()){this._E=[],this.oE=!1,this.aE=[],this.uE=null,this.cE=!1,this.lE=!1,this.EE=[],this._r=new To(this,"async_queue_retry"),this.hE=()=>{const n=ts();n&&w(_a,"Visibility state changed to "+n.visibilityState),this._r.Xn()},this.TE=e;const t=ts();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.hE)}get isShuttingDown(){return this.oE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.PE(),this.IE(e)}enterRestrictedMode(e){if(!this.oE){this.oE=!0,this.lE=e||!1;const t=ts();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.hE)}}enqueue(e){if(this.PE(),this.oE)return new Promise((()=>{}));const t=new ze;return this.IE((()=>this.oE&&this.lE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this._E.push(e),this.RE())))}async RE(){if(this._E.length!==0){try{await this._E[0](),this._E.shift(),this._r.reset()}catch(e){if(!Ht(e))throw e;w(_a,"Operation failed with retryable error: "+e)}this._E.length>0&&this._r.Yn((()=>this.RE()))}}IE(e){const t=this.TE.then((()=>(this.cE=!0,e().catch((n=>{throw this.uE=n,this.cE=!1,We("INTERNAL UNHANDLED ERROR: ",ya(n)),n})).then((n=>(this.cE=!1,n))))));return this.TE=t,t}enqueueAfterDelay(e,t,n){this.PE(),this.EE.indexOf(e)>-1&&(t=0);const s=di.createAndSchedule(this,e,t,n,(i=>this.AE(i)));return this.aE.push(s),s}PE(){this.uE&&R(47125,{VE:ya(this.uE)})}verifyOperationInProgress(){}async dE(){let e;do e=this.TE,await e;while(e!==this.TE)}fE(e){for(const t of this.aE)if(t.timerId===e)return!0;return!1}mE(e){return this.dE().then((()=>{this.aE.sort(((t,n)=>t.targetTimeMs-n.targetTimeMs));for(const t of this.aE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.dE()}))}pE(e){this.EE.push(e)}AE(e){const t=this.aE.indexOf(e);this.aE.splice(t,1)}}function ya(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}class bt extends Or{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new ga,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new ga(e),this._firestoreClient=void 0,await e}}}function Jd(r,e){const t=typeof r=="object"?r:bu(),n=typeof r=="string"?r:e||ar,s=Nu(t,"firestore").getImmediate({identifier:n});if(!s._initialized){const i=Cu("firestore");i&&Cl(s,...i)}return s}function Kr(r){if(r._terminated)throw new T(p.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Fd(r),r._firestoreClient}function Fd(r){var n,s,i,a;const e=r._freezeSettings(),t=Il(r._databaseId,((n=r._app)==null?void 0:n.options.appId)||"",r._persistenceKey,(s=r._app)==null?void 0:s.options.apiKey,e);r._componentsProvider||(i=e.localCache)!=null&&i._offlineComponentProvider&&((a=e.localCache)!=null&&a._onlineComponentProvider)&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Cd(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(u){const c=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(c),_online:c}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iu extends Ud{constructor(e){super(),this.firestore=e}convertBytes(e){return new _e(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new B(this.firestore,null,t)}}class un{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Et extends wu{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new ir(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(Vt("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new T(p.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Et._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Et._jsonSchemaVersion="firestore/documentSnapshot/1.0",Et._jsonSchema={type:j("string",Et._jsonSchemaVersion),bundleSource:j("string","DocumentSnapshot"),bundleName:j("string"),bundle:j("string")};class ir extends Et{data(e={}){return super.data(e)}}class qt{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new un(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((n=>{e.call(t,new ir(this._firestore,this._userDataWriter,n.key,n,new un(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new T(p.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((o=>{H(s._snapshot.query)?_s(s._snapshot.query):ks(s.query._query);const u=new ir(s._firestore,s._userDataWriter,o.doc.key,o.doc,new un(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((o=>i||o.type!==3)).map((o=>{const u=new ir(s._firestore,s._userDataWriter,o.doc.key,o.doc,new un(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);let c=-1,l=-1;return o.type!==0&&(c=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),l=a.indexOf(o.doc.key)),{type:qd(o.type),doc:u,oldIndex:c,newIndex:l}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new T(p.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=qt._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=vs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function qd(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return R(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qt._jsonSchemaVersion="firestore/querySnapshot/1.0",qt._jsonSchema={type:j("string",qt._jsonSchemaVersion),bundleSource:j("string","QuerySnapshot"),bundleName:j("string"),bundle:j("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bd(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new T(p.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class yi{}class Vu extends yi{}function Xd(r,e,...t){let n=[];e instanceof yi&&n.push(e),n=n.concat(t),(function(i){const a=i.filter((u=>u instanceof Ei)).length,o=i.filter((u=>u instanceof Qr)).length;if(a>1||a>0&&o>0)throw new T(p.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(const s of n)r=s._apply(r);return r}class Qr extends Vu{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new Qr(e,t,n)}_apply(e){const t=this._parse(e);return vu(e._query,t),new Pt(e.firestore,e.converter,cs(e._query,t))}_parse(e){const t=js(e.firestore);return(function(i,a,o,u,c,l,h){let d;if((function(x,V){if(typeof x=="number"&&isNaN(x)&&V!=="=="&&V!=="!="&&V!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(x===null&&V!=="=="&&V!=="!="&&V!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(h,l),c.isKeyField()){if(l==="array-contains"||l==="array-contains-any")throw new T(p.INVALID_ARGUMENT,`Invalid Query. You can't perform '${l}' queries on documentId().`);if(l==="in"||l==="not-in"){Ta(h,l);const y=[];for(const x of h)y.push(Ea(u,i,x));d={arrayValue:{values:y}}}else d=Ea(u,i,h)}else l!=="in"&&l!=="not-in"&&l!=="array-contains-any"||Ta(h,l),d=Ml(o,a,h,l==="in"||l==="not-in");return W.create(c,l,d)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Zd(r,e,t){const n=e,s=Vt("where",r);return Qr._create(s,n,t)}class Ei extends yi{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ei(e,t)}_parse(e){const t=this._queryConstraints.map((n=>n._parse(e))).filter((n=>n.getFilters().length>0));return t.length===1?t[0]:Pe.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s;const o=i.getFlattenedFilters();for(const u of o)vu(a,u),a=cs(a,u)})(e._query,t),new Pt(e.firestore,e.converter,cs(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Ti extends Vu{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new Ti(e,t,n)}_apply(e){return new Pt(e.firestore,e.converter,_r(e._query,this._limit,this._limitType))}}function em(r){return Ti._create("limit",r,"F")}function Ea(r,e,t){if(typeof(t=Ge(t))=="string"){if(t==="")throw new T(p.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!ro(e)&&t.indexOf("/")!==-1)throw new T(p.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const n=e.path.child(L.fromString(t));if(!v.isDocumentKey(n))throw new T(p.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Oi(r,new v(n))}if(t instanceof B)return Oi(r,t._key);throw new T(p.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${vr(t)}.`)}function Ta(r,e){if(!Array.isArray(r)||r.length===0)throw new T(p.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function vu(r,e){const t=(function(s,i){for(const a of s)for(const o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new T(p.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new T(p.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tm(r){r=Ie(r,B);const e=Ie(r.firestore,bt),t=Kr(e);return Tu(t,r._key).then((n=>Au(e,r,n)))}function nm(r){r=Ie(r,B);const e=Ie(r.firestore,bt),t=Kr(e);return Tu(t,r._key,{source:"server"}).then((n=>Au(e,r,n)))}function rm(r){r=Ie(r,Pt);const e=Ie(r.firestore,bt),t=Kr(e),n=new Iu(e);return Bd(r._query),kd(t,r._query).then((s=>new qt(e,n,r,s)))}function sm(r,e,t){r=Ie(r,B);const n=Ie(r.firestore,bt),s=Md(r.converter,e),i=js(n);return wi(n,[Ol(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Ae.none())])}function im(r,e,t,...n){r=Ie(r,B);const s=Ie(r.firestore,bt),i=js(s);let a;return a=typeof(e=Ge(e))=="string"||e instanceof Sr?Ul(i,"updateDoc",r._key,e,t,n):Ll(i,"updateDoc",r._key,e),wi(s,[a.toMutation(r._key,Ae.exists(!0))])}function am(r){return wi(Ie(r.firestore,bt),[new Ss(r._key,Ae.none())])}function wi(r,e){const t=Kr(r);return Od(t,e)}function Au(r,e,t){const n=t.docs.get(e._key),s=new Iu(r);return new Et(r,s,e._key,n,new un(t.hasPendingWrites,t.fromCache),e.converter)}const wa="@firebase/firestore",Ia="4.20.0";(function(e,t=!0){Wu(Gu),zu(new ju("firestore",((n,{instanceIdentifier:s,options:i})=>{const a=n.getProvider("app").getImmediate(),o=new bt(new ol(n.getProvider("auth-internal")),new ll(a,n.getProvider("app-check-internal")),tc(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o}),"PUBLIC").setMultipleInstances(!0)),Vi(wa,Ia,e),Vi(wa,Ia,"esm2020")})();export{nm as a,Qd as b,am as c,Kd as d,tm as e,Wd as f,Jd as g,rm as h,em as l,Xd as q,sm as s,im as u,Zd as w};
