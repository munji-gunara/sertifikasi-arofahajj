'use client';
import { useEffect, useRef, useState } from 'react';

type Props = {
  endValue: number;
  suffix?: string;
  durationMs?: number;
  decimals?: number;
};

export default function CountUp({ endValue, suffix = '', durationMs = 1200, decimals = 0 }: Props) {
  const [val, setVal] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const p = Math.min((ts - startRef.current) / durationMs, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(endValue * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [endValue, durationMs]);

  return <span>{val.toFixed(decimals)}{suffix}</span>;
}
