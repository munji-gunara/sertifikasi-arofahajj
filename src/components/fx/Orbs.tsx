'use client';
import { motion } from 'framer-motion';

export default function Orbs() {
  const base = "blur-3xl rounded-full absolute opacity-30";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <motion.div
        className={`${base} w-80 h-80 bg-gradient-to-br from-[#b89b4f] to-[#f1dd9c] -top-20 -left-10`}
        animate={{ x: [0, 20, -10, 0], y: [0, 10, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`${base} w-96 h-96 bg-gradient-to-br from-blue-500 to-purple-600 top-40 right-[-60px]`}
        animate={{ x: [0, -15, 10, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
