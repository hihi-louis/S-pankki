import { useState } from "react";
import { FinanceIllustration } from "../components/FinanceIllustration";
import { IconSparkle } from "../components/Icons";

/** The customer who is signed in by Continue or Sign up. Set VITE_DEFAULT_CUSTOMER to use another one. */
const DEFAULT_CUSTOMER = (import.meta.env.VITE_DEFAULT_CUSTOMER as string | undefined) ?? "CUST05020";

interface Props {
  /** Resolves when the ID is accepted; throws with a message to show otherwise. */
  onLogin: (customerId: string) => Promise<void>;
  /** An error from outside, e.g. the ID from the URL does not exist. */
  initialError?: string | null;
}

/**
 * Welcome screen for the prototype: wordmark, tagline, an illustration, and two ways in that do the same thing
 * (Continue and Sign up both open the main screen as the demo customer; there is no real sign-up).
 */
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
    <main className="welcome">
      <div className="welcome-top">
        <h1 className="wordmark">
          Sipi
          <span className="wordmark-spark" aria-hidden="true">
            <IconSparkle />
          </span>
        </h1>
        <p className="tagline">Your money coach on the road to safe spending!</p>
      </div>

      <div className="welcome-art">
        <FinanceIllustration />
      </div>

      <div className="welcome-actions">
        {error && (
          <p id="login-error" className="login-error" role="alert">
            {error}
          </p>
        )}
        <button type="button" className="cta welcome-cta" disabled={busy} onClick={() => void enter()} autoFocus>
          {busy ? "Signing in…" : "Continue"}
        </button>
        <p className="welcome-signup">
          Don't have an account?{" "}
          <button type="button" className="welcome-link" disabled={busy} onClick={() => void enter()}>
            Sign up
          </button>
        </p>
        <p className="welcome-note">Demo only: there is no password. All data is synthetic.</p>
      </div>
    </main>
  );
}
