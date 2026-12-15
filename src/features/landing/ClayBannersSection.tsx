import { motion, useReducedMotion } from 'motion/react';
import { CreditCard, Users } from 'lucide-react';
import {
  ClayCharacterSaver,
  ClayCharacterSender,
  ClayCharacterTraveler,
} from '../../components/assets/PitacaCharacters';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import type { DialogMode } from './OnboardingDialog';

type ClayBannersSectionProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

const COMMUNITY_STATS = [
  { value: '120K+', label: 'Active Wallets' },
  { value: '< 1.5s', label: 'P2P Settlement' },
  { value: '4.9 ★', label: 'App Store Rating' },
];

export function ClayBannersSection({ onOpenDialog }: ClayBannersSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Pitaca community and character showcase"
      className="px-4 py-20 sm:px-6 sm:py-24"
      style={{ backgroundColor: 'var(--bg-canvas-alt)' }}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Main Sculpted Clay Character Banner */}
        <ClayCard elevated className="relative overflow-hidden p-5 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full opacity-45 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FDE6C4 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Copy & Stats — min-w-0 prevents grid track blowout on narrow screens */}
            <div className="min-w-0 lg:col-span-6">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                <Users className="h-4 w-4" aria-hidden="true" />
                Made for Everyday People
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                Real life moves fast. Your wallet keeps up.
              </h2>
              <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
                Whether you&apos;re splitting dinner with friends, saving for your next trip, or paying abroad—Pitaca
                feels warm, human, and effortless.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {COMMUNITY_STATS.map((stat) => (
                  <div key={stat.label} className="clay-inset p-3.5 text-center">
                    <p
                      className="text-lg font-extrabold tabular-nums sm:text-xl"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <ClayButton variant="primary" onClick={() => onOpenDialog('signup')}>
                  Join Pitaca Free
                </ClayButton>
              </div>
            </div>

            {/* 3D Clay Characters Trio — allow wrapping and fluid sizing so the box never overflows mobile viewports */}
            <div className="min-w-0 lg:col-span-6">
              <div className="clay-inset relative flex flex-wrap items-end justify-center gap-3 px-3 pt-6 pb-4 sm:flex-nowrap sm:gap-5 sm:px-4 sm:pt-8">
                <motion.div
                  initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReduced ? undefined : { y: -8, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="flex flex-col items-center"
                >
                  <ClayCharacterSender className="h-20 w-20 sm:h-36 sm:w-36" />
                  <span className="clay-pill mt-1 px-2.5 py-1 text-center text-[11px] font-bold sm:px-3" style={{ color: 'var(--text-primary)' }}>
                    P2P Senders
                  </span>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReduced ? undefined : { y: -10, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.08 }}
                  className="flex flex-col items-center"
                >
                  <ClayCharacterSaver className="h-24 w-24 sm:h-40 sm:w-40" />
                  <span className="clay-pill mt-1 px-2.5 py-1 text-center text-[11px] font-bold text-[var(--accent-primary)] sm:px-3">
                    Goal Savers
                  </span>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReduced ? undefined : { y: -8, rotate: 3 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.16 }}
                  className="flex flex-col items-center"
                >
                  <ClayCharacterTraveler className="h-20 w-20 sm:h-36 sm:w-36" />
                  <span className="clay-pill mt-1 px-2.5 py-1 text-center text-[11px] font-bold text-[var(--accent-coral)] sm:px-3">
                    Global Spenders
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </ClayCard>

        {/* Secondary Compact Clay Promo Banner */}
        <div
          className="clay-card flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row sm:px-8"
          style={{ backgroundColor: 'var(--bg-clay-tint-coral)' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="clay-pill flex h-10 w-10 shrink-0 items-center justify-center text-[var(--accent-coral)]"
              aria-hidden="true"
            >
              <CreditCard className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold sm:text-base" style={{ color: 'var(--text-primary)' }}>
                Switch to Pitaca in 60 seconds — get your first virtual card free.
              </p>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                No credit check, no minimum deposit, and instant Apple Pay / Google Pay setup.
              </p>
            </div>
          </div>
          <ClayButton variant="coral" className="shrink-0" onClick={() => onOpenDialog('signup')}>
            Claim Free Card
          </ClayButton>
        </div>
      </div>
    </section>
  );
}
