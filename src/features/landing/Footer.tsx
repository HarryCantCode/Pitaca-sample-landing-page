import { PitacaLogo } from '../../components/assets/PitacaAssets';

export function Footer() {
  return (
    <footer
      className="border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-lg font-extrabold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            <PitacaLogo className="h-8 w-8" />
            <span>Pitaca</span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            A modern digital wallet and banking experience crafted for effortless transfers, smart vaults, and
            everyday clarity.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Product
            </h3>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li><a href="#features" className="hover:text-[var(--text-primary)]">Features</a></li>
              <li><a href="#cards" className="hover:text-[var(--text-primary)]">Virtual Cards</a></li>
              <li><a href="#pricing" className="hover:text-[var(--text-primary)]">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Trust
            </h3>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li><a href="#security" className="hover:text-[var(--text-primary)]">Security</a></li>
              <li><a href="#faq" className="hover:text-[var(--text-primary)]">Help &amp; FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li><a href="#security" className="hover:text-[var(--text-primary)]">Privacy Policy</a></li>
              <li><a href="#security" className="hover:text-[var(--text-primary)]">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs sm:flex-row"
        style={{ color: 'var(--text-muted)' }}
      >
        <p>© {new Date().getFullYear()} Pitaca Financial Technologies. All rights reserved.</p>
        <p>Demo landing page prototype.</p>
      </div>
    </footer>
  );
}
