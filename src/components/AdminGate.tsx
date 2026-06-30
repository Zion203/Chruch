"use client";

// Admin gate. In remote (Supabase) mode this is a real email/password sign-in
// for the single admin account. In local mode it's a light PIN (see lib/config)
// — deterrence only, since that code runs in the browser.

import { useEffect, useState } from "react";
import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";
import { ADMIN_PIN, ADMIN_UNLOCK_KEY } from "@/lib/config";
import { currentUserEmail, signIn } from "@/lib/remote";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const { lang, remote } = useApp();
  const [checked, setChecked] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // local (PIN) state
  const [pin, setPin] = useState("");
  // remote (sign-in) state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => {
    (async () => {
      if (remote) {
        const who = await currentUserEmail().catch(() => null);
        setUnlocked(!!who);
      } else {
        setUnlocked(sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "1");
      }
      setChecked(true);
    })();
  }, [remote]);

  if (!checked) return null;
  if (unlocked) return <>{children}</>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(false);
    if (remote) {
      setBusy(true);
      try {
        await signIn(email.trim(), password);
        setUnlocked(true);
      } catch {
        setErr(true);
      } finally {
        setBusy(false);
      }
    } else {
      if (pin === ADMIN_PIN) {
        sessionStorage.setItem(ADMIN_UNLOCK_KEY, "1");
        setUnlocked(true);
      } else {
        setErr(true);
        setPin("");
      }
    }
  }

  return (
    <div className="gate">
      <div className="gate__icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      </div>
      <h1 className="gate__title">{t("admin_title", lang)}</h1>
      <p className="gate__note">{t("admin_gate_note", lang)}</p>

      <form className="gate__form" onSubmit={submit}>
        {remote ? (
          <>
            <label className="field__label" htmlFor="admin-email">{t("admin_email", lang)}</label>
            <input
              id="admin-email"
              className="input"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErr(false); }}
              autoFocus
            />
            <label className="field__label" htmlFor="admin-pass">{t("admin_password", lang)}</label>
            <input
              id="admin-pass"
              className="input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErr(false); }}
            />
            {err && <p className="form-error" role="alert">{t("admin_signin_wrong", lang)}</p>}
            <button type="submit" className="btn btn--primary btn--block" disabled={busy}>
              {busy ? t("saving", lang) : t("admin_signin", lang)}
            </button>
          </>
        ) : (
          <>
            <label className="visually-hidden" htmlFor="admin-pin">{t("admin_pin_label", lang)}</label>
            <input
              id="admin-pin"
              className="input"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              placeholder={t("admin_pin_label", lang)}
              value={pin}
              onChange={(e) => { setPin(e.target.value); setErr(false); }}
              autoFocus
            />
            {err && <p className="form-error" role="alert">{t("admin_pin_wrong", lang)}</p>}
            <button type="submit" className="btn btn--primary btn--block">{t("admin_unlock", lang)}</button>
          </>
        )}
      </form>
    </div>
  );
}
