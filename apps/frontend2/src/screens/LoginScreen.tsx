import { useState } from "react";

/** The customer who is signed in when the person presses Continue. Set VITE_DEFAULT_CUSTOMER to use another one. */
const DEFAULT_CUSTOMER = (import.meta.env.VITE_DEFAULT_CUSTOMER as string | undefined) ?? "CUST05020";

interface Props {
  /** Resolves when the ID is accepted; throws with a message to show otherwise. */
  onLogin: (customerId: string) => Promise<void>;
  /** An error from outside, e.g. the ID from the URL does not exist. */
  initialError?: string | null;
}

/** A one-button login: no ID to type. Continue signs in the default demo customer. */
export function LoginScreen({ onLogin, initialError }: Props) {
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [busy, setBusy] = useState(false);

  async function enter() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await onLogin(DEFAULT_CUSTOMER);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <main className="login">
      <div className="login-top">
        <img className="login-mark" src="/logo.png" alt="" />
        <h1>Hi, I'm Sipi</h1>
        <p>Your personal economic trainer. Plain answers from your own transactions.</p>
      </div>

      <div className="login-form">
        {error && (
          <p id="login-error" className="login-error" role="alert">
            {error}
          </p>
        )}
        <button type="button" className="cta" disabled={busy} onClick={() => void enter()} autoFocus>
          {busy ? "Signing in…" : "Continue"}
        </button>
      </div>

      <p className="login-note">Demo only: there is no password. All data is synthetic.</p>
    </main>
  );
}
