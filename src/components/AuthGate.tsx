import { useEffect, useState } from "react";
import type { ReactNode, FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

export default function AuthGate({
  children,
}: {
  children: ReactNode;
}) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"signin" | "signup" | "forgot" | "reset" | "complete">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [activeDay, setActiveDay] = useState<number | null>(null);

  const week = [
    { day: "M", name: "Monday", height: 39 },
    { day: "T", name: "Tuesday", height: 66 },
    { day: "W", name: "Wednesday", height: 48 },
    { day: "T", name: "Thursday", height: 92 },
    { day: "F", name: "Friday", height: 39 },
    { day: "S", name: "Saturday", height: 66 },
    { day: "S", name: "Sunday", height: 28 },
  ];

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (event === "PASSWORD_RECOVERY") setMode("reset");
        setLoading(false);
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) setError(signInError.message);
    setSubmitting(false);
  }

  async function signUp(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (password !== confirmPassword) {
      setError("Those passwords don’t match.");
      return;
    }

    setSubmitting(true);

    const codeHashBuffer = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(accessCode),
    );
    const signupInviteCodeHash = Array.from(new Uint8Array(codeHashBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { signup_invite_code_hash: signupInviteCodeHash } },
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      setNotice("Check your inbox for a confirmation email to finish creating your account.");
      setAccessCode("");
    }

    setSubmitting(false);
  }

  async function sendPasswordReset(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      setNotice("If an account exists for that email, you’ll receive a password reset link shortly.");
    }

    setSubmitting(false);
  }

  async function resetPassword(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (password !== confirmPassword) {
      setError("Those passwords don’t match.");
      return;
    }

    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError(updateError.message);
    } else {
      setMode("complete");
      setPassword("");
      setConfirmPassword("");
    }

    setSubmitting(false);
  }

  function changeMode(nextMode: "signin" | "signup" | "forgot") {
    setMode(nextMode);
    setError("");
    setNotice("");
    setPassword("");
    setConfirmPassword("");
  }

  if (loading) return <p>Loading...</p>;

  if (!session || mode === "reset" || mode === "complete") {
    const isReset = mode === "reset";
    const isComplete = mode === "complete";
    const formMode = mode === "signup" ? "signup" : mode === "forgot" ? "forgot" : "signin";

    return (
      <main className="auth-page">
        <section className="auth-story" aria-label="Health Coach">
          <a className="auth-brand" href="/" aria-label="Health Coach home">
            <span className="auth-brand-mark" aria-hidden="true">h</span>
            <span>health<span className="auth-brand-light">coach</span></span>
          </a>

          <div className="auth-story-content">
            <span className="auth-eyebrow">YOUR HEALTH, IN YOUR HANDS</span>
            <h1 className="auth-story-title">
              Small steps.
              <br />
              Stronger you.
            </h1>
            <p className="auth-story-copy">
              A calmer way to keep track of your training, fueling, and how
              you feel along the way.
            </p>
            <div className="auth-progress-card">
              <div className="auth-progress-heading">
                <span>This week</span>
                <span className="auth-progress-tag">YOUR PACE</span>
              </div>
              <div className="auth-progress-bars" aria-label="Activity this week">
                {week.map(({ day, name, height }, index) => (
                  <button
                    key={name}
                    type="button"
                    className={`auth-chart-day ${activeDay === index ? "active" : ""}`}
                    aria-label={`${name}, sample activity`}
                    aria-pressed={activeDay === index}
                    onMouseEnter={() => setActiveDay(index)}
                    onMouseLeave={() => setActiveDay(null)}
                    onFocus={() => setActiveDay(index)}
                    onBlur={() => setActiveDay(null)}
                    onClick={() => setActiveDay(index)}
                  >
                    <span className="auth-chart-track">
                      <span className="auth-progress-bar" style={{ height: `${height}%` }} />
                    </span>
                    <span className="auth-progress-day">{day}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="auth-story-footer">A little better, one day at a time.</p>
        </section>

        <section className="auth-panel">
          <div className="auth-form-wrap">
            <div className="auth-mobile-brand">
              <span className="auth-brand-mark" aria-hidden="true">h</span>
              <span>health<span className="auth-brand-light">coach</span></span>
            </div>
            <span className="auth-form-eyebrow">
              {isReset
                ? "ONE LAST STEP"
                : isComplete
                  ? "YOU’RE ALL SET"
                  : formMode === "signin"
                    ? "WELCOME BACK"
                    : formMode === "forgot"
                      ? "PASSWORD HELP"
                      : "A GOOD PLACE TO START"}
            </span>
            <h2 className="auth-title">
              {isReset
                ? "Choose a new password"
                : isComplete
                  ? "Your password is updated"
                  : formMode === "forgot"
                    ? "Reset your password"
                    : formMode === "signin"
                      ? "Sign in to your space"
                      : "Create your account"}
            </h2>
            <p className="auth-subtitle">
              {isReset
                ? "Choose a new password for your account."
                : isComplete
                  ? "Your account is ready to use with your new password."
                  : formMode === "forgot"
                    ? "Enter the email address linked to your account and we’ll send you a reset link."
                    : formMode === "signin"
                      ? "Your progress is right where you left it."
                      : "Enter your invite code to create your private account."}
            </p>

            {!isReset && !isComplete && formMode !== "forgot" && (
              <div className="auth-tabs" role="tablist" aria-label="Account options">
                <button
                  type="button"
                  role="tab"
                  aria-selected={formMode === "signin"}
                  className={formMode === "signin" ? "auth-tab active" : "auth-tab"}
                  onClick={() => changeMode("signin")}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={formMode === "signup"}
                  className={formMode === "signup" ? "auth-tab active" : "auth-tab"}
                  onClick={() => changeMode("signup")}
                >
                  Create account
                </button>
              </div>
            )}

            {isComplete ? (
              <button
                className="auth-submit"
                type="button"
                onClick={() => setMode("signin")}
              >
                Continue to your account <span aria-hidden="true">→</span>
              </button>
            ) : (
              <form
                className="auth-form"
                onSubmit={
                  isReset
                    ? resetPassword
                    : formMode === "forgot"
                      ? sendPasswordReset
                      : formMode === "signin"
                        ? signIn
                        : signUp
                }
              >
                {!isReset && (
                  <label className="auth-field">
                    <span>Email address</span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                )}

                {formMode === "signin" && !isReset && (
                  <label className="auth-field">
                    <span>Password</span>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </label>
                )}

                {isReset && (
                  <>
                    <label className="auth-field">
                      <span>New password</span>
                      <input
                        type="password"
                        placeholder="Create a new password"
                        autoComplete="new-password"
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </label>
                    <label className="auth-field">
                      <span>Confirm new password</span>
                      <input
                        type="password"
                        placeholder="Enter your new password again"
                        autoComplete="new-password"
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </label>
                  </>
                )}

                {formMode === "signup" && (
                  <>
                    <label className="auth-field">
                      <span>Password</span>
                      <input
                        type="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </label>
                    <label className="auth-field">
                      <span>Confirm password</span>
                      <input
                        type="password"
                        placeholder="Enter your password again"
                        autoComplete="new-password"
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </label>
                    <label className="auth-field">
                      <span>Invite code</span>
                      <input
                        type="password"
                        placeholder="Enter your invite code"
                        autoComplete="off"
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value)}
                        required
                      />
                    </label>
                  </>
                )}

                {formMode === "signin" && (
                  <button
                    className="auth-link"
                    type="button"
                    onClick={() => changeMode("forgot")}
                  >
                    Forgot password?
                  </button>
                )}

                {error && <p className="auth-message error" role="alert">{error}</p>}
                {notice && <p className="auth-message success" role="status">{notice}</p>}

                <button className="auth-submit" type="submit" disabled={submitting}>
                  {submitting
                    ? "Please wait..."
                    : isReset
                      ? "Update password"
                      : formMode === "forgot"
                        ? "Send reset link"
                        : formMode === "signin"
                          ? "Sign in"
                          : "Create account"}
                  {!submitting && <span aria-hidden="true">→</span>}
                </button>
              </form>
            )}

            {(formMode === "forgot" || isReset) && (
              <button
                className="auth-link auth-back-link"
                type="button"
                onClick={() => changeMode("signin")}
              >
                Back to sign in
              </button>
            )}

            <p className="auth-privacy">
              Private by design <span aria-hidden="true">·</span> Just for you
            </p>
          </div>
        </section>
      </main>
    );
  }

  return <>{children}</>;
}