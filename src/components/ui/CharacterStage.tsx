import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type CharacterInteractionType = 'peek' | 'lean' | 'sit' | 'hold' | 'interact';

export type CharacterLayerConfig = {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  dropShadow?: string;
  glowBackground?: string;
};

export type ContactShadowSpec = {
  className: string;
  color?: string;
};

type CharacterStageProps = {
  /** Semantic interaction pattern between character and UI component */
  interaction: CharacterInteractionType;
  /** Real interactive UI component placed in the middle z-10 layer */
  children: ReactNode;
  /** Character parts positioned behind the component (z-0) */
  backLayer?: ReactNode;
  /** Character parts (hands, elbows, props) overlapping in front of the component (z-20) */
  frontLayer?: ReactNode;
  /** Soft contact shadows placed directly at physical touch points (z-15) */
  contactShadows?: ContactShadowSpec[];
  /** Wrapper classes (relative positioning anchor for the component) */
  className?: string;
};

/**
 * Reusable 3-layer Character-to-Component composition stage:
 * - z-0: Background character torso/head & ambient lighting
 * - z-10: Interactive HTML/CSS component (card, wallet, pricing tier)
 * - z-15: Soft physical contact shadows along component touch points
 * - z-20: Foreground hands/arms/props resting on or gripping the component
 */
export function CharacterStage({
  interaction,
  children,
  backLayer,
  frontLayer,
  contactShadows = [],
  className = '',
}: CharacterStageProps) {
  return (
    <div
      data-character-interaction={interaction}
      className={`relative overflow-visible ${className}`.trim()}
    >
      {backLayer && (
        <div className="pointer-events-none" aria-hidden="true">
          {backLayer}
        </div>
      )}

      <div className="relative z-10">{children}</div>

      {contactShadows.map((shadow, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[15] rounded-full blur-md ${shadow.className}`}
          style={{ backgroundColor: shadow.color ?? 'rgba(120, 95, 70, 0.22)' }}
        />
      ))}

      {frontLayer && (
        <div className="pointer-events-none" aria-hidden="true">
          {frontLayer}
        </div>
      )}
    </div>
  );
}

type CharacterLayerMotionProps = {
  children: ReactNode;
  className?: string;
  zIndex?: 'back' | 'front';
  initialY?: number;
  initialX?: number;
  delay?: number;
  animateOnMount?: boolean;
};

export function CharacterMotionLayer({
  children,
  className = '',
  zIndex = 'back',
  initialY = 20,
  initialX = 0,
  delay = 0,
  animateOnMount = false,
}: CharacterLayerMotionProps) {
  const prefersReduced = useReducedMotion();
  const zClass = zIndex === 'front' ? 'z-20' : 'z-0';

  if (prefersReduced) {
    return <div className={`pointer-events-none absolute ${zClass} ${className}`.trim()}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      {...(animateOnMount
        ? { animate: { opacity: 1, x: 0, y: 0 } }
        : {
            whileInView: { opacity: 1, x: 0, y: 0 },
            viewport: { once: true, amount: 0.2 },
          })}
      transition={{ type: 'spring', stiffness: 230, damping: 20, delay }}
      className={`pointer-events-none absolute ${zClass} ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
