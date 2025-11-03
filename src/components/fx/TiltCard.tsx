'use client';
import { useMotionValue, useSpring, motion } from 'framer-motion';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  maxTilt?: number; // derajat
  className?: string;
};

export default function TiltCard({ children, maxTilt = 12, className = '' }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(y, { stiffness: 150, damping: 12 });
  const ry = useSpring(x, { stiffness: 150, damping: 12 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;  // 0..1
    const py = (e.clientY - rect.top) / rect.height;  // 0..1
    const tiltX = (0.5 - py) * (maxTilt * 2);
    const tiltY = (px - 0.5) * (maxTilt * 2);
    x.set(tiltY);
    y.set(tiltX);
  };

  const reset = () => {
    x.set(0); y.set(0);
  };

  return (
    <motion.div
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
