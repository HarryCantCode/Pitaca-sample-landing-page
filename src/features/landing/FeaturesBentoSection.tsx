import { motion, useReducedMotion } from 'motion/react';
import { Globe2, Layers, Send, WalletCards } from 'lucide-react';
import { ClayVaultIllustration } from '../../components/assets/PitacaAssets';
import {
  ClayCoinAsset,
  ClayMiniCardAsset,
  ClayPersonBadge,
} from '../../components/assets/PitacaScrollAssets';
import { CharacterMotionLayer, CharacterStage } from '../../components/ui/CharacterStage';
import { ClayCard } from '../../components/ui/ClayCard';

const FEATURES = [
  {
    id: 'p2p',
    title: 'Instant P2P Transfers',
    description:
      'Send or split bills with anyone in seconds using a @pitaca tag or phone number — zero transfer fees, 24/7.',
    tag: 'Real-Time Settlement',
    icon: Send,
    tint: 'var(--bg-clay-tint-sage)',
    accent: 'var(--accent-primary)',
    span: 'md:col-span-7',
  },
  {
    id: 'vaults',
    title: 'Smart Savings Vaults',
    description:
      'Automatically round up spare change from every coffee or ride into dedicated goal vaults earning 4.2% APY.',
    tag: 'Auto-Roundups',
    customIllustration: true,
    tint: 'var(--bg-clay-tint-amber)',
    accent: 'var(--accent-amber)',
    span: 'md:col-span-5',
  },
  {
    id: 'fx',
    title: 'Multi-Currency Wallets',
    description:
      'Hold, convert, and spend in 30+ currencies at the real interbank exchange rate with no weekend markups.',
    tag: 'Global Ready',
    icon: Globe2,
    tint: 'var(--bg-clay-tint-coral)',
    accent: 'var(--accent-coral)',
    span: 'md:col-span-5',
  },
  {
    id: 'cards',
    title: 'Disposable Virtual Cards',
    description:
      'Generate single-use virtual cards for trials and online checkouts. Freeze or replace any card in one tap.',
    tag: 'Safer Checkout',
    icon: WalletCards,
    tint: 'var(--bg-clay)',
    accent: 'var(--accent-primary)',
    span: 'md:col-span-7',
  },
];

/**
 * Core Capabilities Bento grid: showcases P2P transfers, Smart Savings Vaults,
 * multi-currency wallets, and disposable virtual cards.
 */
export function FeaturesBentoSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="features"
      className="px-4 py-20 sm:px-6 sm:py-24"
      style={{ backgroundColor: 'var(--bg-canvas-alt)' }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            Core Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            Everything your money needs, all in one place.
          </h2>
          <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            Spend, save, send, and grow your money with <strong>lower fees</strong>, <strong> cashback rewards</strong>, <strong>multi-currency wallets</strong>,
            and <strong>smart savings</strong> tools designed for everyday life.
          </p>
        </div>

        <div className="mt-20 grid gap-6 sm:mt-24 md:grid-cols-12">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            // Disable inner ClayCard hover on Vaults so the outer wrapper lifts card, shadows, and character together.
            const isVaults = feature.id === 'vaults';
            const cardElement = (
              <ClayCard
                interactive={!isVaults}
                className={`flex h-full flex-col justify-between p-7 sm:p-8 ${isVaults ? 'md:pt-12 lg:pt-14' : ''
                  }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: feature.tint,
                        boxShadow: 'inset 2px 2px 6px rgba(255,255,255,0.8), 4px 6px 12px rgba(120,95,70,0.08)',
                      }}
                    >
                      {feature.customIllustration ? (
                        <ClayVaultIllustration className="h-10 w-10" />
                      ) : (
                        Icon && <Icon className="h-7 w-7" style={{ color: feature.accent }} aria-hidden="true" />
                      )}
                    </div>
                    <span
                      className="clay-pill px-3 py-1 text-xs font-semibold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {feature.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                    {feature.description}
                  </p>
                </div>

                {feature.id === 'p2p' && (
                  <div className="clay-inset mt-6 flex flex-wrap items-center justify-between gap-3 p-3.5">
                    <motion.div
                      initial={prefersReduced ? false : { x: -14, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.15 }}
                    >
                      <ClayPersonBadge
                        name="Maya"
                        bgStart="#FDE6C4"
                        bgEnd="#E87E64"
                        shirtColor="#0F766E"
                        className="!py-1.5 !pl-1.5 !pr-3"
                      />
                    </motion.div>

                    <motion.div
                      initial={prefersReduced ? false : { scale: 0.6, rotate: -25, opacity: 0 }}
                      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.25 }}
                      className="flex items-center gap-2"
                    >
                      <ClayCoinAsset className="h-10 w-10 text-xs" />
                      <span className="text-xs font-extrabold tabular-nums text-[var(--accent-primary)]">
                        +$45.00
                      </span>
                    </motion.div>

                    <motion.div
                      initial={prefersReduced ? false : { x: 14, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.2 }}
                    >
                      <ClayPersonBadge
                        name="Jordan"
                        bgStart="#CCFBF1"
                        bgEnd="#14948A"
                        shirtColor="#E06D53"
                        className="!py-1.5 !pl-1.5 !pr-3"
                      />
                    </motion.div>
                  </div>
                )}

                {feature.id === 'vaults' && (
                  <div
                    className="clay-inset mt-6 flex items-center justify-between gap-3 overflow-hidden px-4 py-2"
                    style={{ background: 'linear-gradient(135deg, #FEF6E7 0%, #FDE6C4 100%)' }}
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-amber)]">
                        Goal Vault
                      </p>
                      <p
                        className="mt-0.5 text-lg font-extrabold tabular-nums"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                      >
                        $3,420.00
                      </p>
                    </div>
                    <motion.div
                      initial={prefersReduced ? false : { y: 18, scale: 0.9, opacity: 0 }}
                      whileInView={{ y: 0, scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
                      className="w-28 shrink-0 sm:w-32"
                    >
                      <img
                        src="/assets/pitaca-clay-vault.png"
                        alt=""
                        aria-hidden="true"
                        className="h-auto w-full select-none"
                        style={{ filter: 'drop-shadow(0 10px 12px rgba(120, 95, 70, 0.20))' }}
                        loading="lazy"
                      />
                    </motion.div>
                  </div>
                )}

                {feature.id === 'cards' && (
                  <div className="clay-inset mt-6 flex items-center justify-between gap-4 overflow-hidden p-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        initial={prefersReduced ? false : { y: 18, rotate: -10, opacity: 0 }}
                        whileInView={{ y: 0, rotate: -4, opacity: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
                      >
                        <ClayMiniCardAsset variant="emerald" />
                      </motion.div>
                      <motion.div
                        initial={prefersReduced ? false : { y: 24, rotate: 12, opacity: 0 }}
                        whileInView={{ y: 0, rotate: 4, opacity: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.25 }}
                        className="-ml-6 hidden sm:block"
                      >
                        <ClayMiniCardAsset variant="coral" />
                      </motion.div>
                    </div>
                    <span className="text-xs font-bold text-[var(--text-secondary)]">
                      1-Tap Freeze
                    </span>
                  </div>
                )}

                <a
                  href="#pricing"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-primary)] hover:underline"
                >
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </ClayCard>
            );

            return (
              <motion.div
                key={feature.title}
                className={`relative ${feature.span}`}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReduced || !isVaults ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                  delay: prefersReduced ? 0 : index * 0.08,
                }}
              >
                {isVaults ? (
                  <CharacterStage
                    interaction="lean"
                    className="h-full"
                    contactShadows={[
                      {
                        className: 'top-0.5 right-[182px] hidden h-4 w-24 md:block lg:right-[200px] lg:w-28',
                        color: 'rgba(120, 95, 70, 0.24)',
                      },
                      {
                        className: 'top-0 right-6 hidden h-3.5 w-28 md:block lg:right-7 lg:w-32',
                        color: 'rgba(120, 95, 70, 0.22)',
                      },
                    ]}
                    backLayer={
                      <CharacterMotionLayer
                        zIndex="back"
                        initialY={20}
                        delay={0.15}
                        className="-top-[178px] right-5 hidden w-60 md:block lg:-top-[198px] lg:right-6 lg:w-[16.5rem]"
                      >
                        <div
                          className="absolute -inset-4 rounded-full opacity-75 blur-2xl"
                          style={{ background: 'radial-gradient(circle, #CCFBF1 0%, #FDE6C4 55%, transparent 75%)' }}
                        />
                        <img
                          src="/assets/pitaca-clay-phone-peek.png?v=5"
                          alt=""
                          className="relative h-auto w-full select-none"
                          style={{ filter: 'drop-shadow(0 12px 16px rgba(120, 95, 70, 0.18))' }}
                          loading="lazy"
                        />
                      </CharacterMotionLayer>
                    }
                    frontLayer={
                      <CharacterMotionLayer
                        zIndex="front"
                        initialY={20}
                        delay={0.15}
                        className="-top-[178px] right-5 hidden w-60 md:block lg:-top-[198px] lg:right-6 lg:w-[16.5rem]"
                      >
                        <img
                          src="/assets/pitaca-clay-phone-arms.png?v=5"
                          alt=""
                          className="relative h-auto w-full select-none"
                          loading="lazy"
                        />
                      </CharacterMotionLayer>
                    }
                  >
                    {cardElement}
                  </CharacterStage>
                ) : (
                  cardElement
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
