'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  label?: string;
}

export function CircularProgress({
  value,
  size = 120,
  strokeWidth = 8,
  showLabel = true,
  label = 'Score',
}: CircularProgressProps) {
  const progress = useMotionValue(0);
  const displayValue = useTransform(progress, (latest) => Math.round(latest));

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Determine color based on score
  const getColor = (val: number) => {
    if (val <= 40) return '#EF4444'; // error
    if (val <= 70) return '#F59E0B'; // warning
    return '#10B981'; // success
  };

  const strokeColor = getColor(value);

  useEffect(() => {
    const controls = animate(progress, value, {
      duration: 0.5,
      ease: [0.65, 0, 0.35, 1],
    });
    return controls.stop;
  }, [value, progress]);

  return (
    <div className="relative inline-flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--neutral-200)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{
            pathLength: useTransform(
              progress,
              [0, 100],
              [0, 1]
            ),
          }}
          strokeDasharray={circumference}
          strokeDashoffset={0}
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span className="text-4xl font-bold font-display text-neutral-900">
            {displayValue.get()}%
          </motion.span>
          <span className="text-sm font-medium text-neutral-600">{label}</span>
        </div>
      )}
    </div>
  );
}
