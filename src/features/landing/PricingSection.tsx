import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { CharacterMotionLayer, CharacterStage } from '../../components/ui/CharacterStage';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayCard } from '../../components/ui/ClayCard';
import type { DialogMode } from './OnboardingDialog';

type PricingSectionProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

type BillingCycle = 'monthly' | 'annual';

const PLANS = [
  {
    name: 'Personal',
    badge: null,
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Everything you need for daily spending, instant P2P, and your first savings vault.',
    features: [
      'Free virtual Pitaca card',
      'Instant P2P transfers',
      'Up to 2 Smart Savings Vaults',
      'Standard interbank FX up to $1,000/mo',
    ],
    ctaLabel: 'Start Free',
    variant: 'secondary' as const,
    elevated: false,
  },
  {
    name: 'Pitaca Plus',
    badge: 'Most Popular',
    monthlyPrice: 4.99,
    annualPrice: 3.99,
    description: 'Unlimited vaults, custom ceramic card finishes, and boosted APY on your savings.',
    features: [
      'Custom matte ceramic physical card',
      'Unlimited Smart Vaults (4.2% APY)',
      'Unlimited disposable virtual cards',
      'Zero FX fees worldwide',
    ],
    ctaLabel: 'Upgrade to Plus',
    variant: 'primary' as const,
    elevated: true,
  },
  {
    name: 'Business',
    badge: null,
    monthlyPrice: 14.99,
    annualPrice: 11.99,
    description: 'Built for freelancers and growing teams with multi-user approvals and receipt capture.',
    features: [
      'Up to 10 team virtual & physical cards',
      'Automated expense categorization',
      'Multi-currency receiving accounts',
      'Priority 24/7 human support',
    ],
    ctaLabel: 'Open Business Account',
    variant: 'secondary' as const,
    elevated: false,
  },
];

/**
 * Transparent pricing tiers with a monthly/annual toggle and strikethrough
 * discount display; plan CTAs open `OnboardingDialog` via `onOpenDialog`.
 */
export function PricingSection({ onOpenDialog }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('annual');

  return (
    <section
      id="pricing"
      className="px-4 py-20 sm:px-6 sm:py-24"
      style={{ backgroundColor: 'var(--bg-canvas-alt)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header sits at z-0 so the character's hair (inside z-10 CharacterStage) overlaps the toggle edge solidly */}
        <div className="relative z-0 mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Transparent Pricing
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            Simple plans with zero surprises.
          </h2>
          <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            Start free in under two minutes. Upgrade or cancel anytime with one tap.
          </p>

          {/* Billing Cycle Toggle */}
          <div
            className="clay-inset mt-7 inline-flex items-center p-1.5"
            role="group"
            aria-label="Billing frequency"
          >
            {(['monthly', 'annual'] as const).map((cycle) => {
              const isSelected = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setBilling(cycle)}
                  className="relative min-h-[40px] rounded-full px-5 py-2 text-sm font-bold transition-colors"
                  style={{
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="billing-pill"
                      className="clay-pill absolute inset-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">
                    {cycle === 'monthly' ? 'Monthly' : 'Annual (Save 20%)'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <CharacterStage
          interaction="peek"
          className="relative z-10 mt-40 sm:mt-48"
          contactShadows={[
            {
              className: 'top-1 left-[calc(50%-82px)] h-4 w-20 -translate-x-1/2',
              color: 'rgba(120, 95, 70, 0.22)',
            },
            {
              className: 'top-1 left-[calc(50%+82px)] h-4 w-20 -translate-x-1/2',
              color: 'rgba(120, 95, 70, 0.22)',
            },
          ]}
          backLayer={
            <CharacterMotionLayer
              zIndex="back"
              initialY={28}
              className="-top-44 left-1/2 w-60 -translate-x-1/2 sm:-top-52 sm:w-68 lg:-top-56 lg:w-72"
            >
              <div
                className="absolute -inset-6 rounded-full opacity-80 blur-2xl"
                style={{ background: 'radial-gradient(circle, #FDE6C4 0%, #CCFBF1 55%, transparent 75%)' }}
              />
              <img
                src="/assets/pitaca-clay-pointing.png"
                alt=""
                className="relative h-auto w-full select-none"
                style={{ filter: 'drop-shadow(0 16px 20px rgba(120, 95, 70, 0.24))' }}
                loading="lazy"
              />
            </CharacterMotionLayer>
          }
          frontLayer={
            <CharacterMotionLayer
              zIndex="front"
              initialY={28}
              className="-top-44 left-1/2 w-60 -translate-x-1/2 sm:-top-52 sm:w-68 lg:-top-56 lg:w-72"
            >
              <img
                src="/assets/pitaca-clay-pointing-hands.png?v=2"
                alt=""
                className="relative h-auto w-full select-none"
                loading="lazy"
              />
            </CharacterMotionLayer>
          }
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const price = billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
              return (
                <ClayCard
                  key={plan.name}
                  elevated={plan.elevated}
                  interactive
                  className={`flex flex-col justify-between p-7 sm:p-8 ${plan.elevated ? 'pt-14 sm:pt-16 ring-2 ring-[var(--accent-primary)]/20' : ''
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span
                          className="rounded-full px-3 py-1 text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--bg-clay-tint-coral)',
                            color: 'var(--accent-coral)',
                          }}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline gap-2">
                      {billing === 'annual' && plan.monthlyPrice > 0 && (
                        <span
                          className="text-lg font-bold line-through tabular-nums"
                          style={{ color: 'var(--text-muted)' }}
                          aria-label={`Previous price $${plan.monthlyPrice.toFixed(2)} per month`}
                        >
                          ${plan.monthlyPrice.toFixed(2)}
                        </span>
                      )}
                      <span
                        className="text-4xl font-extrabold tabular-nums"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                      >
                        ${price.toFixed(price === 0 ? 0 : 2)}
                      </span>
                      <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        {price === 0 ? 'forever' : '/ month'}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {plan.description}
                    </p>

                    <ul className="mt-6 space-y-3 text-sm" style={{ color: 'var(--text-primary)' }}>
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <ClayButton
                      variant={plan.variant}
                      className="w-full"
                      onClick={() => onOpenDialog('signup')}
                    >
                      {plan.ctaLabel}
                    </ClayButton>
                  </div>
                </ClayCard>
              );
            })}
          </div>
        </CharacterStage>
      </div>
    </section>
  );
}
