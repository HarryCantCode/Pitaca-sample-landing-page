import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type ClayCardProps = {
  children: ReactNode;
  elevated?: boolean;
  interactive?: boolean;
  className?: string;
};

export function ClayCard({
  children,
  elevated = false,
  interactive = false,
  className = '',
}: ClayCardProps) {
  const prefersReduced = useReducedMotion();
  const baseClass = elevated ? 'clay-card-elevated' : 'clay-card';

  if (!interactive) {
    return <div className={`${baseClass} ${className}`.trim()}>{children}</div>;
  }

  return (
    <motion.div
      className={`${baseClass} ${className}`.trim()}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
    >
      {children}
    </motion.div>
  );
}
