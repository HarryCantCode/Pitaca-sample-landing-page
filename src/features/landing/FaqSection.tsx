import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How fast can I open a Pitaca wallet?',
    a: 'Under two minutes. Verify your email, confirm your identity with a quick selfie and ID, and your virtual Pitaca card is ready immediately.',
  },
  {
    q: 'Are there any hidden monthly or transfer fees?',
    a: 'Never. Personal accounts are $0/month, and instant peer-to-peer transfers between Pitaca users are always free.',
  },
  {
    q: 'How does Pitaca keep my money and cards safe?',
    a: 'Pitaca uses hardware-backed biometric passkeys, 256-bit encryption, real-time fraud screening, and one-tap card freeze or disposable virtual cards for online checkouts.',
  },
  {
    q: 'Can I hold and spend multiple currencies while traveling?',
    a: 'Yes! Hold 30+ currencies directly inside your Pitaca wallet and convert at the real interbank exchange rate without weekend markups.',
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Questions &amp; Answers
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
            Everything you need to know.
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <details key={item.q} name="pitaca-faq" className="clay-faq clay-card group p-5 sm:p-6">
              <summary className="flex items-center justify-between gap-4 text-base font-bold sm:text-lg">
                <span style={{ color: 'var(--text-primary)' }}>{item.q}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
