import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PitacaLogo } from '../../components/assets/PitacaAssets';
import { ClayButton } from '../../components/ui/ClayButton';

export type DialogMode = 'signup' | 'signin' | null;

type OnboardingDialogProps = {
  mode: DialogMode;
  onClose: () => void;
};

/**
 * Native top-layer modal (`<dialog>.showModal()`) shared by all signup/signin CTAs.
 * Uses `closedby="any"` for native light-dismiss and Escape key closing.
 */
export function OnboardingDialog({ mode, onClose }: OnboardingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const emailId = useId();
  const nameId = useId();

  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mode) {
      setSubmitted(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isSignup = mode === 'signup';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="clay-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PitacaLogo className="h-9 w-9" />
            <h2
              id={titleId}
              className="text-xl font-extrabold"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {isSignup ? 'Open Your Free Pitaca Wallet' : 'Sign In to Pitaca'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="clay-pill flex h-10 w-10 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 text-center">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--bg-clay-tint-sage)', color: 'var(--accent-primary)' }}
            >
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              {isSignup ? 'Welcome to Pitaca!' : 'Magic link sent!'}
            </h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              We sent a confirmation link to <strong>{email}</strong>. Check your inbox to continue.
            </p>
            <div className="mt-6">
              <ClayButton variant="primary" className="w-full" onClick={onClose}>
                Done
              </ClayButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <div>
                <label htmlFor={nameId} className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Full Name
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Cruz"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="clay-inset mt-1.5 block w-full px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            )}

            <div>
              <label htmlFor={emailId} className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Email Address
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="clay-inset mt-1.5 block w-full px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <ClayButton type="submit" variant="primary" className="mt-2 w-full">
              {isSignup ? 'Create Free Account' : 'Send Sign-In Link'}
            </ClayButton>
          </form>
        )}
      </div>
    </dialog>
  );
}
