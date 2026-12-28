import { useState, type FormEvent } from "react";
import { ArrowLeft, KeyRound, LogIn, Mail, ShieldAlert, UserPlus } from "lucide-react";
import { supabase } from "@/lib/supabase";

export type AuthMode =
  | "signIn"
  | "signUp"
  | "confirm"
  | "reset"
  | "updatePassword";

export function AuthScreen({
  initialMode = "signIn",
  onOpenSos,
  onPasswordUpdated,
}: {
  initialMode?: AuthMode;
  onOpenSos: () => void;
  onPasswordUpdated?: () => void;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function switchMode(next: AuthMode) {
    setMode(next);
    setError("");
    setNotice("");
  }

  async function handleSignIn(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setError("");
    setNotice("");
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (signInError) {
        setError(signInError.message);
      }
    } catch {
      setError("Could not sign in. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSignUp(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setError("");
    setNotice("");
    const cleanEmail = email.trim();
    if (!cleanEmail || password.length < 6) {
      setError("Enter a valid email and a password of at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo:
            typeof window !== "undefined" ? window.location.origin : undefined,
          data: {
            display_name: name.trim(),
          },
        },
      });
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      // Require email confirmation before opening the main app when no session is issued.
      if (!data.session) {
        setPassword("");
        setMode("confirm");
      }
    } catch {
      setError("Could not create account. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    if (!supabase) return;
    const cleanEmail = email.trim();
    if (!cleanEmail) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: cleanEmail,
        options: {
          emailRedirectTo:
            typeof window !== "undefined" ? window.location.origin : undefined,
        },
      });
      if (resendError) {
        setError(resendError.message);
      } else {
        setNotice("Confirmation email sent again.");
      }
    } catch {
      setError("Could not resend confirmation email.");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setError("");
    setNotice("");
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Enter your account email.");
      return;
    }
    setBusy(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        cleanEmail,
        {
          redirectTo:
            typeof window !== "undefined" ? window.location.origin : undefined,
        },
      );
      if (resetError) {
        setError(resetError.message);
      } else {
        setNotice("Password reset link sent. Check your email.");
      }
    } catch {
      setError("Could not send password reset email.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdatePassword(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setError("");
    setNotice("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });
      if (updateError) {
        setError(updateError.message);
        return;
      }
      setPassword("");
      onPasswordUpdated?.();
    } catch {
      setError("Could not update password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="rounded-lg bg-plum p-6">
        <p className="text-xs font-bold tracking-widest text-amber">CONQUEST</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-white">
          {mode === "signUp"
            ? "Create your account."
            : mode === "confirm"
              ? "Confirm your email."
              : mode === "reset"
                ? "Reset password."
                : mode === "updatePassword"
                  ? "Choose a new password."
                  : "Sign in to Conquest."}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          {mode === "confirm"
            ? `We sent a confirmation link to ${email.trim()}. Open it to activate your account before continuing.`
            : mode === "reset"
              ? "Enter your email and we will send a password reset link."
              : mode === "updatePassword"
                ? "Enter a new password for your account."
                : "Your goals, habits, notes, and recovery check-ins are private to your account."}
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-line bg-card p-3 text-sm font-semibold text-plum">
          {error}
        </div>
      )}
      {notice && (
          <div className="rounded-lg border border-line bg-pale p-3 text-sm font-semibold text-plum">
            {notice}
          </div>
      )}

          {mode === "confirm" && (
            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleResend()}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum disabled:opacity-60"
              >
                <Mail size={16} />
                {busy ? "Sending..." : "Resend confirmation email"}
              </button>
              <button
                type="button"
                onClick={() => switchMode("signIn")}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
              >
                <ArrowLeft size={16} />
                Back to sign in
              </button>
            </div>
          )}

          {mode === "signIn" && (
            <form onSubmit={(e) => void handleSignIn(e)} className="flex flex-col gap-3">
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">EMAIL</span>
                <input
                  type="email"
                  autoComplete="email"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">PASSWORD</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum disabled:opacity-60"
              >
                <LogIn size={16} />
                {busy ? "Signing in..." : "Sign in"}
              </button>
              <div className="flex items-center justify-between gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => switchMode("signUp")}
                  className="font-semibold text-purple"
                >
                  Create account
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("reset")}
                  className="font-semibold text-muted"
                >
                  Forgot password?
                </button>
              </div>
            </form>
          )}

          {mode === "signUp" && (
            <form onSubmit={(e) => void handleSignUp(e)} className="flex flex-col gap-3">
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">
                  YOUR NAME · OPTIONAL
                </span>
                <input
                  type="text"
                  autoComplete="name"
                  maxLength={40}
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">EMAIL</span>
                <input
                  type="email"
                  autoComplete="email"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">
                  PASSWORD (MIN 6 CHARS)
                </span>
                <input
                  type="password"
                  autoComplete="new-password"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum disabled:opacity-60"
              >
                <UserPlus size={16} />
                {busy ? "Creating account..." : "Create account"}
              </button>
              <button
                type="button"
                onClick={() => switchMode("signIn")}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
              >
                <ArrowLeft size={16} />
                Already have an account? Sign in
              </button>
            </form>
          )}

          {mode === "reset" && (
            <form onSubmit={(e) => void handleReset(e)} className="flex flex-col gap-3">
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">EMAIL</span>
                <input
                  type="email"
                  autoComplete="email"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum disabled:opacity-60"
              >
                <Mail size={16} />
                {busy ? "Sending link..." : "Send reset link"}
              </button>
              <button
                type="button"
                onClick={() => switchMode("signIn")}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
              >
                <ArrowLeft size={16} />
                Back to sign in
              </button>
            </form>
          )}

          {mode === "updatePassword" && (
            <form
              onSubmit={(e) => void handleUpdatePassword(e)}
              className="flex flex-col gap-3"
            >
              <label className="block rounded-lg border border-line bg-card p-3">
                <span className="text-xs font-bold tracking-wide text-purple">
                  NEW PASSWORD (MIN 6 CHARS)
                </span>
                <input
                  type="password"
                  autoComplete="new-password"
                  className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum disabled:opacity-60"
              >
                <KeyRound size={16} />
                {busy ? "Saving..." : "Save new password"}
              </button>
            </form>
          )}

          <button
            type="button"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
            onClick={onOpenSos}
          >
            <ShieldAlert size={16} />
            Open SOS without setup
          </button>
        </>
      );
}
