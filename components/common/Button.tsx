'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  icon?: LucideIcon;
  fullWidth?: boolean;
}

export function PrimaryButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon,
  fullWidth = false,
}: PrimaryButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        h-12 px-8 rounded-md font-semibold text-base
        bg-gradient-primary text-white
        shadow-card hover:shadow-card-hover
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        transition-all duration-normal
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon,
  fullWidth = false,
}: PrimaryButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        h-12 px-8 rounded-md font-semibold text-base
        bg-neutral-100 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100
        border border-neutral-300 dark:border-neutral-600
        hover:bg-neutral-200 hover:border-primary-indigo-500
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        transition-all duration-normal
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
}
