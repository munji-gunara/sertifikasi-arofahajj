'use client';
import { useEffect, useState } from 'react';

export default function Spotlight() {
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10"
      style={{
        background: `radial-gradient(350px at ${pos.x}px ${pos.y}px, rgba(184,155,79,0.18), transparent 60%)`,
        mixBlendMode: 'soft-light'
      }}
    />
  );
}
