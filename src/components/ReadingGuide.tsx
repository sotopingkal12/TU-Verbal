import { useEffect, useState } from 'react';

interface ReadingGuideProps {
  active: boolean;
}

/**
 * Optional horizontal reading guide band for dyslexia / ADHD focus tracking.
 * Follows pointer Y position and keyboard focus smoothly without blocking clicks.
 */
export function ReadingGuide({ active }: ReadingGuideProps) {
  const [y, setY] = useState<number>(220);

  useEffect(() => {
    if (!active) return;

    const handlePointerMove = (e: PointerEvent) => {
      setY(e.clientY);
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || typeof target.getBoundingClientRect !== 'function') return;
      const rect = target.getBoundingClientRect();
      if (rect.height > 0 && rect.top >= 0 && rect.top <= window.innerHeight) {
        setY(rect.top + rect.height / 2);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('focusin', handleFocusIn, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('focusin', handleFocusIn);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="reading-guide-bar"
      className="no-print pointer-events-none fixed inset-x-0 z-30 h-11 -translate-y-1/2 border-y transition-[top] duration-75"
      style={{
        top: `${y}px`,
        backgroundColor: 'var(--ruler-tint)',
        borderColor: 'var(--ruler-border)',
      }}
    />
  );
}
