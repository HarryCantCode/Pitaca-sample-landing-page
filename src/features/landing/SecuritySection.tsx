import { Fingerprint, LockKeyhole, ShieldAlert } from 'lucide-react';
import { CharacterMotionLayer, CharacterStage } from '../../components/ui/CharacterStage';
import { ClayCard } from '../../components/ui/ClayCard';

const SECURITY_PILLARS = [
  {
    title: 'Biometric Passkeys',
    description:
      'Sign in and approve high-value transfers with Face ID, Touch ID, or hardware passkeys — no SMS codes to intercept.',
    icon: Fingerprint,
  },
  {
    title: 'Real-Time Fraud Shield',
    description:
      'Every transaction is screened in milliseconds. Unusual merchant or location activity triggers an instant confirmation prompt.',
    icon: ShieldAlert,
  },
  {
    title: 'One-Tap Card Freeze',
    description:
      'Misplaced your card? Freeze it instantly in the Pitaca app and unfreeze it the second it turns up in your jacket pocket.',
    icon: LockKeyhole,
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Bank-Grade Protection
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            Warm on the outside. Vault-grade underneath.
          </h2>
          <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            Your funds are safeguarded with end-to-end TLS 1.3 encryption, segregated partner custody, and instant user
            controls.
          </p>
        </div>

        <CharacterStage
          interaction="interact"
          className="mt-20 sm:mt-24"
          contactShadows={[
            {
              className: '-top-2 right-[21%] hidden h-4 w-40 md:block',
              color: 'rgba(120, 95, 70, 0.24)',
            },
          ]}
          frontLayer={
            <CharacterMotionLayer
              zIndex="front"
              initialX={-32}
              initialY={0}
              className="-top-[266px] right-6 hidden w-48 sm:w-52 md:right-[18%] md:block lg:-top-[312px] lg:w-56"
            >
              <div
                className="absolute -inset-4 rounded-full opacity-75 blur-2xl"
                style={{ background: 'radial-gradient(circle, #FDE6C4 0%, #FDF0EC 55%, transparent 75%)' }}
              />
              <img
                src="/assets/pitaca-clay-walking-shield.png"
                alt=""
                className="relative h-auto w-full select-none"
                style={{ filter: 'drop-shadow(0 12px 14px rgba(120, 95, 70, 0.22))' }}
                loading="lazy"
              />
            </CharacterMotionLayer>
          }
        >
          <div className="grid gap-6 md:grid-cols-3">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <ClayCard key={pillar.title} elevated className="h-full p-7 pt-9">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--bg-clay-tint-coral)',
                      color: 'var(--accent-coral)',
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {pillar.description}
                  </p>
                </ClayCard>
              );
            })}
          </div>
        </CharacterStage>
      </div>
    </section>
  );
}
