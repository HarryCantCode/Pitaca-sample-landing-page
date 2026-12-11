import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, CreditCard } from 'lucide-react';
import { ClayDebitCard, type CardTheme } from '../../components/assets/PitacaAssets';
import { CharacterMotionLayer, CharacterStage } from '../../components/ui/CharacterStage';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import type { DialogMode } from './OnboardingDialog';

type CardShowcaseSectionProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

const CARD_OPTIONS: { id: CardTheme; label: string; swatch: string }[] = [
  { id: 'emerald', label: 'Warm Emerald', swatch: '#0F766E' },
  { id: 'terracotta', label: 'Terracotta Coral', swatch: '#E06D53' },
  { id: 'sandstone', label: 'Warm Sandstone', swatch: '#E7DDD0' },
];

export function CardShowcaseSection({ onOpenDialog }: CardShowcaseSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedTheme, setSelectedTheme] = useState<CardTheme>('terracotta');

  return (
    <section
      id="cards"
      className="px-4 pt-36 pb-20 sm:px-6 sm:pt-44 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Interactive Card Preview with large peeking character via CharacterStage */}
        <div className="lg:col-span-6">
          <CharacterStage
            interaction="peek"
            contactShadows={[
              {
                className: '-top-2 left-1/2 h-4 w-52 -translate-x-1/2',
                color: 'rgba(120, 95, 70, 0.18)',
              },
            ]}
            backLayer={
              <CharacterMotionLayer
                zIndex="back"
                initialY={24}
                className="-top-36 left-1/2 w-64 -translate-x-1/2 sm:-top-44 sm:w-72 lg:w-80"
              >
                <div
                  className="absolute -inset-6 rounded-full opacity-80 blur-2xl"
                  style={{ background: 'radial-gradient(circle, #FDF0EC 0%, #FDE6C4 55%, transparent 78%)' }}
                />
                <img
                  src="/assets/pitaca-clay-cards-peek.png"
                  alt=""
                  className="relative h-auto w-full select-none"
                  style={{ filter: 'drop-shadow(0 16px 20px rgba(120, 95, 70, 0.24))' }}
                  loading="lazy"
                />
              </CharacterMotionLayer>
            }
          >
            <ClayCard elevated className="p-6 sm:p-8">
            <motion.div
              key={selectedTheme}
              initial={prefersReduced ? false : { opacity: 0.6, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <ClayDebitCard theme={selectedTheme} lastFour="9042" />
            </motion.div>

            {/* Theme Selector Pills */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Choose Your Card Finish
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Card color finish">
                {CARD_OPTIONS.map((option) => {
                  const isActive = selectedTheme === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedTheme(option.id)}
                      className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                      style={{
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="card-theme-pill"
                          className="clay-pill absolute inset-0 -z-0"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        />
                      )}
                      <span
                        className="relative z-10 h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: option.swatch }}
                        aria-hidden="true"
                      />
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ClayCard>
          </CharacterStage>
        </div>

        {/* Right Copy */}
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--accent-coral)]">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            Virtual &amp; Physical Cards
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            A card that adapts to how you spend.
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            Create instant virtual cards in Apple Pay or Google Pay the moment you sign up, or order a matte ceramic
            physical card in your favorite warm finish.
          </p>

          <ul className="mt-6 space-y-3 text-sm sm:text-base" style={{ color: 'var(--text-primary)' }}>
            {[
              'Set per-merchant spending limits and auto-expiring cards',
              'Real-time push alerts with clean merchant names & categories',
              'Zero foreign transaction fees wherever you travel',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ClayButton variant="coral" onClick={() => onOpenDialog('signup')}>
              Claim Your Custom Card
            </ClayButton>
          </div>
        </div>
      </div>
    </section>
  );
}
