import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PitacaLogo } from '../../components/assets/PitacaAssets';
import { ClayButton } from '../../components/ui/ClayButton';
import type { DialogMode } from './OnboardingDialog';

type NavbarProps = {
  onOpenDialog: (mode: DialogMode) => void;
};

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Cards', href: '#cards' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenDialog }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="clay-pill flex items-center justify-between px-4 py-2.5 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2.5 rounded-full pr-2 text-lg font-extrabold tracking-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            <PitacaLogo className="h-9 w-9 shrink-0" />
            <span>Pitaca</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-clay)]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <ClayButton
              variant="secondary"
              className="!min-block-size-[40px] !px-4 !py-2 text-sm"
              onClick={() => onOpenDialog('signin')}
            >
              Sign In
            </ClayButton>
            <ClayButton
              variant="primary"
              className="!min-block-size-[40px] !px-5 !py-2 text-sm"
              onClick={() => onOpenDialog('signup')}
            >
              Open Free Account
            </ClayButton>
          </div>

          <button
            type="button"
            className="clay-btn clay-btn--secondary !min-block-size-[44px] !px-3 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="clay-card-elevated mt-3 p-5 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-[var(--bg-clay)]"
                  style={{ color: 'var(--text-primary)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-4">
              <ClayButton
                variant="secondary"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDialog('signin');
                }}
              >
                Sign In
              </ClayButton>
              <ClayButton
                variant="primary"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDialog('signup');
                }}
              >
                Open Free Account
              </ClayButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
