import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ClayCoinAsset,
  ClayMiniCardAsset,
  ClayMoneyPill,
  ClayPersonBadge,
} from '../../components/assets/PitacaScrollAssets';

export function ScrollClayParallax() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  // Scroll-linked clay trajectories (people, money, cards)
  const person1Y = useTransform(smoothProgress, [0, 1], [80, -240]);
  const person1Rotate = useTransform(smoothProgress, [0, 1], [-6, 8]);

  const coinY = useTransform(smoothProgress, [0, 1], [140, -320]);
  const coinRotate = useTransform(smoothProgress, [0, 1], [0, 45]);

  const cardY = useTransform(smoothProgress, [0, 1], [220, -260]);
  const cardRotate = useTransform(smoothProgress, [0, 1], [10, -12]);

  const moneyPillY = useTransform(smoothProgress, [0, 1], [280, -200]);
  const person2Y = useTransform(smoothProgress, [0, 1], [340, -180]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden 2xl:block"
      aria-hidden="true"
    >
      {/* Left Margin: Clay Person + Clay Coin */}
      <motion.div
        style={{ y: person1Y, rotate: person1Rotate }}
        className="absolute top-[28%] left-6"
      >
        <ClayPersonBadge
          name="Maya • Sent $45"
          bgStart="#FDE6C4"
          bgEnd="#E87E64"
          shirtColor="#0F766E"
        />
      </motion.div>

      <motion.div
        style={{ y: coinY, rotate: coinRotate }}
        className="absolute top-[56%] left-12"
      >
        <ClayCoinAsset className="h-14 w-14" />
      </motion.div>

      <motion.div
        style={{ y: moneyPillY }}
        className="absolute top-[78%] left-6"
      >
        <ClayMoneyPill amount="+$250.00" label="Vault Roundup" />
      </motion.div>

      {/* Right Margin: Clay Card + Clay Person */}
      <motion.div
        style={{ y: cardY, rotate: cardRotate }}
        className="absolute top-[34%] right-8"
      >
        <ClayMiniCardAsset variant="coral" />
      </motion.div>

      <motion.div
        style={{ y: person2Y, rotate: person1Rotate }}
        className="absolute top-[66%] right-6"
      >
        <ClayPersonBadge
          name="Jordan • Paid"
          bgStart="#CCFBF1"
          bgEnd="#14948A"
          shirtColor="#E06D53"
        />
      </motion.div>
    </div>
  );
}
