import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownLeft, ArrowUpRight, Plus, ShieldCheck, Zap } from 'lucide-react';
import { ClayDebitCard } from '../../components/assets/PitacaAssets';
import { CharacterStage } from '../../components/ui/CharacterStage';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import { KineticText } from '../../components/ui/KineticText';
import type { DialogMode } from './OnboardingDialog';

type HeroSectionProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

function ClayCardGripFingers() {
  const fingerStyle = {
    background: 'linear-gradient(135deg, #FFE2CA 0%, #F6BA90 58%, #DC9468 100%)',
    boxShadow:
      '-3px 4px 8px rgba(7, 59, 54, 0.34), inset 2px 2px 4px rgba(255, 250, 245, 0.82), inset -3px -3px 5px rgba(168, 86, 48, 0.36)',
  };

  return (
    <div
      className="pointer-events-none absolute top-[102px] -right-[6px] z-20 hidden flex-col items-end gap-[3px] sm:flex"
      aria-hidden="true"
    >
      <div className="h-[14px] w-[26px] rounded-full" style={fingerStyle} />
      <div className="h-[15px] w-[30px] rounded-full" style={fingerStyle} />
      <div className="h-[14px] w-[25px] rounded-full" style={fingerStyle} />
    </div>
  );
}

/**
 * Split Hero section with kinetic headline, primary CTAs (`onOpenDialog`),
 * and an interactive clay wallet demo whose card hover syncs with the peeking character.
 */
export function HeroSection({ onOpenDialog }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [balance, setBalance] = useState(12480.5);
  const [activityNote, setActivityNote] = useState('+$350.00 received from Maya');
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [bounceCount, setBounceCount] = useState(0);

  const handleDemoAction = (delta: number, message: string) => {
    setBalance((prev) => Math.max(0, Number((prev + delta).toFixed(2))));
    setActivityNote(message);
    setBounceCount((c) => c + 1);
  };

  return (
    <section className="relative overflow-x-clip px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24">
      {/* Subtle warm ambient blobs */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FDE6C4 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 right-10 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #CCFBF1 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy & CTAs */}
        <div className="lg:col-span-6">
          <div className="clay-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <Zap className="h-4 w-4 text-[var(--accent-coral)]" aria-hidden="true" />
            <span>Zero Hidden Fees • Instant Setup</span>
          </div>

          <h1
            className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            <KineticText text="Save More. Spend Smarter. Bank Without Limits." />
          </h1>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            Meet <strong>Pitaca</strong> the modern digital wallet that helps you keep more of your money through lower fees,
            cashback rewards, multi-currency wallets, and smart savings tools built for everyday life and global spending.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ClayButton variant="primary" onClick={() => onOpenDialog('signup')}>
              Get Your Pitaca Wallet
            </ClayButton>
            <a href="#cards" className="clay-btn clay-btn--secondary">
              Explore Virtual Cards
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              256-Bit Biometric Security
            </span>
            <span>•</span>
            <span className="font-medium">30+ Currencies at Interbank Rates</span>
          </div>
        </div>

        {/* Right Interactive Clay Wallet Widget */}
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-md lg:ml-0 lg:mr-28"
            onHoverStart={() => setIsCardHovered(true)}
            onHoverEnd={() => setIsCardHovered(false)}
          >
            {/* Floating Clay Card + Peeking Character + Gripping Fingers via CharacterStage */}
            <motion.div
              key={bounceCount}
              animate={
                prefersReduced
                  ? undefined
                  : {
                    y: isCardHovered ? -6 : 0,
                    rotate: isCardHovered ? -1 : 0,
                  }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative z-10 -mb-8 mx-7 sm:mx-8"
            >
              <CharacterStage
                interaction="hold"
                contactShadows={[
                  {
                    className: 'top-[106px] right-0 hidden h-[52px] w-4 sm:block',
                    color: 'rgba(7, 59, 54, 0.28)',
                  },
                ]}
                backLayer={
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, x: -12, scale: 0.96 }}
                    animate={{ opacity: 1, x: isCardHovered ? 4 : 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="absolute top-3 -right-[196px] z-0 hidden w-56 sm:block"
                  >
                    <img
                      src="/assets/pitaca-clay-hero-peek.png"
                      alt=""
                      className="relative h-auto w-full select-none"
                      style={{ filter: 'drop-shadow(0 16px 20px rgba(120, 95, 70, 0.22))' }}
                    />
                  </motion.div>
                }
                frontLayer={<ClayCardGripFingers />}
              >
                <ClayDebitCard theme="emerald" />
              </CharacterStage>
            </motion.div>

            {/* Wallet Balance Surface */}
            <ClayCard elevated className="relative z-10 pt-16 pb-6 px-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Available Wallet Balance
                  </p>
                  <p
                    className="mt-1 text-3xl font-extrabold tabular-nums sm:text-4xl"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                    aria-live="polite"
                  >
                    ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--bg-clay-tint-sage)', color: 'var(--accent-primary)' }}
                >
                  +4.2% APY Vault
                </span>
              </div>

              {/* Interactive Demo Buttons */}
              <div className="mt-6 grid grid-cols-3 gap-3" role="group" aria-label="Interactive wallet demo actions">
                <ClayButton
                  variant="secondary"
                  className="!px-3 !py-2.5 text-xs sm:text-sm"
                  onClick={() => handleDemoAction(-45, 'Sent $45.00 to Jordan')}
                >
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent-coral)]" aria-hidden="true" />
                  Send
                </ClayButton>
                <ClayButton
                  variant="secondary"
                  className="!px-3 !py-2.5 text-xs sm:text-sm"
                  onClick={() => handleDemoAction(120, 'Requested & received $120.00')}
                >
                  <ArrowDownLeft className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  Request
                </ClayButton>
                <ClayButton
                  variant="coral"
                  className="!px-3 !py-2.5 text-xs sm:text-sm"
                  onClick={() => handleDemoAction(250, 'Topped up +$250.00 instantly')}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Top Up
                </ClayButton>
              </div>

              {/* Live Activity Pill */}
              <div
                className="clay-inset mt-5 flex items-center justify-between px-4 py-2.5 text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
                role="status"
                aria-live="polite"
              >
                <span>{activityNote}</span>
                <span className="font-semibold text-[var(--accent-primary)]">Just now</span>
              </div>
            </ClayCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
