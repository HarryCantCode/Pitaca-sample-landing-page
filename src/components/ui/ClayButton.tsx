import type { ReactNode } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

type ClayButtonVariant = 'primary' | 'secondary' | 'coral';

type ClayButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  variant?: ClayButtonVariant;
  children: ReactNode;
  className?: string;
};

export function ClayButton({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...rest
}: ClayButtonProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type={type}
      className={`clay-btn clay-btn--${variant} ${className}`.trim()}
      whileHover={prefersReduced ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
