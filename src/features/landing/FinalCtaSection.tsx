import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Smartphone, Zap } from 'lucide-react';
import { ClayMiniCardAsset, ClayMoneyPill } from '../../components/assets/PitacaScrollAssets';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import type { DialogMode } from './OnboardingDialog';

type FinalCtaSectionProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

const PERKS = ['Free Virtual Card', '4.2% APY Vaults', 'Zero Hidden Fees'];

export function FinalCtaSection({ onOpenDialog }: FinalCtaSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="px-4 py-24 sm:px-6 sm:py-32"
      style={{ backgroundColor: 'var(--bg-canvas-alt)' }}
    >
      <div className="mx-auto max-w-6xl">
        <ClayCard
          elevated
          className="relative overflow-visible p-8 sm:p-12 lg:p-14"
        >
          {/* Ambient Warm Glows (clipped inside card radius) */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
            <div
              className="absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-55 blur-3xl"
              style={{ background: 'radial-gradient(circle, #CCFBF1 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full opacity-55 blur-3xl"
              style={{ background: 'radial-gradient(circle, #FDE6C4 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-20 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6">
              <div className="clay-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold sm:text-sm">
                <Zap className="h-4 w-4 text-[var(--accent-coral)]" aria-hidden="true" />
                <span>60-Second Setup • No Minimum Deposit</span>
              </div>

              <h2
                className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.65rem]"
                style={{ color: 'var(--text-primary)' }}
              >
                Ready to simplify your everyday banking?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
                Join thousands moving money with Pitaca — instant transfers, warm clay clarity, and smart vaults right
                from your phone.
              </p>

              {/* Quick Clay Perk Pills */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {PERKS.map((perk) => (
                  <span
                    key={perk}
                    className="clay-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    {perk}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ClayButton variant="primary" onClick={() => onOpenDialog('signup')}>
                  Create Free Account
                </ClayButton>
                <ClayButton variant="secondary" onClick={() => onOpenDialog('signin')}>
                  <Smartphone className="h-4 w-4 text-[var(--accent-coral)]" aria-hidden="true" />
                  Get iOS &amp; Android App
                </ClayButton>
              </div>
            </div>

            {/* Right 3D Clay Character Overlapping Clay Blast Backdrop */}
            <div className="lg:col-span-6">
              <div className="relative flex min-h-[300px] items-center justify-center overflow-visible sm:min-h-[360px]">
                {/* Sculpted Warm Clay Blast Backdrop Stage */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-[2.25rem] sm:inset-6"
                  style={{
                    background: 'linear-gradient(145deg, #FDF0EC 0%, #FDE6C4 55%, #F5EFE6 100%)',
                    transform: 'rotate(-3deg)',
                    boxShadow:
                      '14px 18px 34px rgba(120, 95, 70, 0.14), inset 5px 5px 14px rgba(255, 255, 255, 0.92), inset -6px -6px 14px rgba(224, 109, 83, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.85)',
                  }}
                  aria-hidden="true"
                >
                  {/* Radial Clay Blast Glow */}
                  <div
                    className="absolute inset-2 rounded-full opacity-90 blur-xl"
                    style={{ background: 'radial-gradient(circle, #FFFDF9 25%, #CCFBF1 65%, transparent 82%)' }}
                  />
                  {/* Comic/Clay Starburst Rays SVG */}
                  <svg className="absolute inset-0 h-full w-full opacity-45" viewBox="0 0 360 320" fill="none">
                    <path
                      d="M180 20L198 112L286 58L226 138L334 156L228 182L292 264L198 210L180 302L162 210L68 264L132 182L26 156L134 138L74 58L162 112L180 20Z"
                      fill="#FFFDF9"
                    />
                  </svg>
                  {/* Floating 3D Clay Orbs */}
                  <div
                    className="absolute -top-4 right-10 h-12 w-12 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #EC856B 0%, #C8563C 100%)',
                      boxShadow:
                        '6px 10px 18px rgba(200, 86, 60, 0.28), inset 3px 3px 6px rgba(255, 255, 255, 0.45)',
                    }}
                  />
                  <div
                    className="absolute bottom-6 -left-4 h-10 w-10 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #19A599 0%, #0F766E 100%)',
                      boxShadow:
                        '6px 10px 18px rgba(15, 118, 110, 0.28), inset 3px 3px 6px rgba(255, 255, 255, 0.4)',
                    }}
                  />
                </div>

                {/* Floating Welcome Perk Banner */}
                <motion.div
                  initial={prefersReduced ? false : { x: -16, y: -10, opacity: 0 }}
                  whileInView={{ x: 0, y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.12 }}
                  className="absolute -top-4 left-0 z-20 sm:-top-8 sm:left-4"
                >
                  <ClayMoneyPill amount="+$25.00" label="Welcome Perk" />
                </motion.div>

                {/* Transparent 3D Matte Claymorphism Character Illustration */}
                <motion.div
                  initial={prefersReduced ? false : { scale: 0.9, y: 24, opacity: 0 }}
                  whileInView={{ scale: 1, y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={prefersReduced ? undefined : { y: -10, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 230, damping: 18 }}
                  className="relative z-10 -my-12 sm:-my-16 lg:-mr-6"
                >
                  <img
                    src="/assets/pitaca-clay-leap.png"
                    alt="Joyful 3D clay character leaping while holding a Pitaca mobile wallet"
                    className="h-auto w-full max-w-[440px] select-none"
                    style={{ filter: 'drop-shadow(0 20px 22px rgba(120, 95, 70, 0.26))' }}
                    loading="lazy"
                  />
                </motion.div>

                {/* Floating Mini Clay Card Banner */}
                <motion.div
                  initial={prefersReduced ? false : { x: 18, y: 14, rotate: 10, opacity: 0 }}
                  whileInView={{ x: 0, y: 0, rotate: 6, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReduced ? undefined : { y: -4, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.2 }}
                  className="absolute right-0 -bottom-6 z-20 hidden sm:block lg:-right-4 lg:-bottom-10"
                >
                  <ClayMiniCardAsset variant="emerald" />
                </motion.div>
              </div>
            </div>
          </div>
        </ClayCard>
      </div>
    </section>
  );
}
