import React, { useState, useEffect } from "react";
import EditorialBlock from "../components/EditorialBlock.jsx";
import MonoLabel from "../components/MonoLabel.jsx";
import Button from "../components/Button.jsx";
import HairlineDivider from "../components/HairlineDivider.jsx";
import AccountSection from "../components/AccountSection.jsx";
import { isNativeRuntime } from "../lib/apiBase.js";
import { startCheckout, getCachedSubscription, refreshSubscriptionStatus } from "../lib/subscriptionApi.js";
import { getAuthState } from "../lib/authApi.js";

/**
 * Paywall — Phase 8b. The value-framing surface that was missing (UAT: a
 * tester hit the bare subscription page post-calibration and it read as a
 * "money grab"). This leads with WHAT STILLFORM IS before the ask.
 *
 * Framing is law-bound (STILLFORM_FRAMING_LAW / CANON): Stillform is a
 * metacognition practice that produces cognitive expansion — sharper thinking,
 * better decisions, deeper self-understanding. Composure is a felt outcome,
 * never the pitch. No "regulate / calm / wellness" language anywhere here.
 *
 * Free boundary (CANON §291): Quick Breathe stays free, always — stated
 * outright so the ask doesn't feel like it's locking the safety valve.
 *
 * DEFAULT COPY — drafted from locked positioning for Arlin to assess on
 * screen. Reachable for review at ?paywall=1 (no permanent entry point until
 * the timing/gating decision is made — that's 8c).
 *
 * Checkout sends the user to Lemon Squeezy via startCheckout(variant). Until
 * the LS checkout URLs are configured in subscriptionApi.js, the CTA shows an
 * "almost ready" line instead of a dead link.
 */

const LIST = {
  listStyle: "none",
  margin: 0,
  padding: 0,
};

const LIST_ITEM = {
  fontFamily: "var(--sf-font-serif)",
  fontSize: "17px",
  lineHeight: 1.5,
  color: "var(--sf-text-primary)",
  paddingLeft: "var(--sf-space-16)",
  position: "relative",
  marginBottom: "var(--sf-space-12)",
};

const ITEM_MARK = {
  position: "absolute",
  left: 0,
  color: "var(--sf-accent)",
};

const FREE_NOTE = {
  fontFamily: "var(--sf-font-sans)",
  fontSize: "13px",
  lineHeight: 1.5,
  color: "var(--sf-text-faint)",
  marginTop: "var(--sf-space-16)",
};

const BACK_BTN = {
  background: "transparent",
  border: "none",
  color: "var(--sf-text-faint)",
  fontFamily: "var(--sf-font-mono)",
  fontSize: "11px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  cursor: "pointer",
  padding: "8px 0",
  marginBottom: "var(--sf-space-24)",
  WebkitTapHighlightColor: "transparent",
};

const STATE_LINE = {
  margin: 0,
  fontFamily: "var(--sf-font-serif)",
  fontWeight: 300,
  fontSize: "17px",
  lineHeight: 1.55,
  color: "var(--sf-text-primary)",
};

const ERR = {
  fontFamily: "var(--sf-font-sans)",
  fontSize: "13px",
  lineHeight: 1.5,
  color: "var(--sf-text-secondary)",
  marginTop: "var(--sf-space-16)",
};

function planStyle(selected) {
  return {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    width: "100%",
    textAlign: "left",
    padding: "var(--sf-space-16)",
    borderRadius: "12px",
    border: `1px solid ${selected ? "var(--sf-accent-line)" : "var(--sf-border-quiet)"}`,
    background: selected ? "var(--sf-accent-glow)" : "transparent",
    cursor: "pointer",
    marginBottom: "var(--sf-space-12)",
    transition: "border-color 160ms ease, background 160ms ease",
  };
}

const PLAN_NAME = {
  fontFamily: "var(--sf-font-sans)",
  fontSize: "14px",
  letterSpacing: "0.04em",
  textTransform: "uppercase",
  color: "var(--sf-text-primary)",
};

const PLAN_SUB = {
  fontFamily: "var(--sf-font-sans)",
  fontSize: "12px",
  color: "var(--sf-text-faint)",
  marginTop: "4px",
};

const PLAN_PRICE = {
  fontFamily: "var(--sf-font-serif)",
  fontSize: "22px",
  color: "var(--sf-text-primary)",
  whiteSpace: "nowrap",
};

const PLAN_UNIT = {
  fontSize: "13px",
  color: "var(--sf-text-faint)",
};

function PlanOption({ id, name, price, sub, selected, onSelect }) {
  return (
    <button type="button" style={planStyle(selected)} aria-pressed={selected} onClick={() => onSelect(id)}>
      <span>
        <span style={{ display: "block", ...PLAN_NAME }}>{name}</span>
        <span style={{ display: "block", ...PLAN_SUB }}>{sub}</span>
      </span>
      <span style={PLAN_PRICE}>
        {price}
        <span style={PLAN_UNIT}> /mo</span>
      </span>
    </button>
  );
}

export default function Paywall({ onClose }) {
  const [variant, setVariant] = useState("annual");
  const [error, setError] = useState("");
  // A6 (Arlin, 2026-09-14): launch = website-only billing. Inside the native
  // shell the store rules forbid showing prices or a buy path for a
  // subscription sold elsewhere, so native renders the account-based frame
  // only (log in; access follows the account). In-app billing is the first
  // post-launch build and replaces this branch.
  const native = isNativeRuntime();

  // 2026-12-21 (first native walk, Arlin): this screen said "Log in below" to
  // a signed-in subscriber. It now reads the real state — who is signed in and
  // whether their subscription was found — and says that, instead of pitching.
  const [auth, setAuth] = useState(() => { try { return getAuthState(); } catch { return { signedIn: false, email: null }; } });
  const [sub, setSub] = useState(() => { try { return getCachedSubscription(); } catch { return null; } });
  const [checked, setChecked] = useState(false); // one status round-trip finished (ok or not)
  const signedIn = !!auth?.signedIn;
  const subscribed = !!(sub && sub.resolved && sub.isSubscribed);
  const notSubscribed = !!(sub && sub.resolved && !sub.isSubscribed);

  useEffect(() => {
    try { window.plausible?.("Paywall Viewed"); } catch { /* non-fatal */ }
  }, []);

  useEffect(() => {
    if (!signedIn) return;
    let cancelled = false;
    setChecked(false);
    refreshSubscriptionStatus()
      .then((r) => { if (!cancelled) { setSub(r); setChecked(true); } })
      .catch(() => { if (!cancelled) setChecked(true); });
    return () => { cancelled = true; };
  }, [signedIn]);

  const onAuthChange = (next) => {
    setAuth(next || { signedIn: false, email: null });
    if (!next?.signedIn) { setSub(null); setChecked(false); }
  };
  const checkingLine = checked
    ? `Signed in as ${auth.email}. Couldn't confirm your subscription just now — it re-checks every time the app opens.`
    : `Signed in as ${auth.email}. Checking your subscription…`;

  const back = (
    <button type="button" onClick={onClose} aria-label="Back to home" style={BACK_BTN}>
      ← back
    </button>
  );

  // Signed in AND the subscription is confirmed: there is nothing to sell and
  // nothing to log into. Say so in one breath and hand over the account tools.
  if (signedIn && subscribed) {
    return (
      <main className="sf-page sf-page--hero">
        {back}
        <div className="sf-fade-enter">
          <EditorialBlock
            label="Your access"
            headline="You're in."
            headlineSize="lg"
            body={`Signed in as ${auth.email}. Your subscription is active on this device, so the full practice is open — nothing else to set up here.`}
          />
        </div>
        <div className="sf-fade-enter sf-fade-enter--delay-1" style={{ marginTop: "var(--sf-space-48)" }}>
          <HairlineDivider />
          <div style={{ marginTop: "var(--sf-space-24)" }}>
            <AccountSection onAuthChange={onAuthChange} />
          </div>
        </div>
      </main>
    );
  }

  const handleStart = () => {
    setError("");
    try { window.plausible?.("Checkout Started", { props: { variant } }); } catch { /* non-fatal */ }
    const res = startCheckout(variant);
    if (!res.ok) {
      setError(
        res.error === "not_configured"
          ? "Almost ready — checkout goes live the moment the plan links are set."
          : "Couldn't open checkout. Try again."
      );
    }
  };

  return (
    <main className="sf-page sf-page--hero">
      {back}
      <div className="sf-fade-enter">
        <EditorialBlock
          label="The practice"
          headline="What you're actually building."
          headlineSize="lg"
          body="Stillform is a metacognition practice. Each session, you name what your mind is doing with a little more precision — and that precision compounds. Over time you read your own patterns faster, make sharper calls under pressure, and understand yourself at a finer grain. Composure is just the part you feel first."
        />
      </div>

      <div className="sf-fade-enter sf-fade-enter--delay-1" style={{ marginTop: "var(--sf-space-48)" }}>
        <MonoLabel size="xs" tone="faint" style={{ display: "block", marginBottom: "var(--sf-space-16)" }}>
          What's included
        </MonoLabel>
        <ul style={LIST}>
          <li style={LIST_ITEM}><span style={ITEM_MARK}>·</span>Unlimited Reframe — the full practice, with your AI partner</li>
          <li style={LIST_ITEM}><span style={ITEM_MARK}>·</span>Your pattern work, and how it shifts over time</li>
          <li style={LIST_ITEM}><span style={ITEM_MARK}>·</span>The roadmap, and every profile you build</li>
        </ul>
        <p style={FREE_NOTE}>Quick Breathe stays free, always. The stabilization valve is never behind a wall.</p>
      </div>

      {native ? (
        <div className="sf-fade-enter sf-fade-enter--delay-2" style={{ marginTop: "var(--sf-space-48)" }}>
          <p style={STATE_LINE}>
            {!signedIn
              ? "Access is tied to your account. Log in below and, if your account has an active subscription, the practice opens here."
              : notSubscribed
                ? `Signed in as ${auth.email}. There's no active subscription on this account yet. Subscriptions are set up on stillformapp.com; once one is on this email, the practice opens here.`
                : checkingLine}
          </p>
          <div style={{ marginTop: "var(--sf-space-24)" }}>
            <button type="button" onClick={onClose} className="sf-link-quiet">Not now ›</button>
          </div>
        </div>
      ) : null}

      {!native ? (
      <>
      <div className="sf-fade-enter sf-fade-enter--delay-2" style={{ marginTop: "var(--sf-space-48)" }}>
        {signedIn ? (
          <p style={{ ...STATE_LINE, marginBottom: "var(--sf-space-24)" }}>
            {notSubscribed
              ? `Signed in as ${auth.email}. There's no active subscription on this account yet — pick a plan and the practice opens.`
              : checkingLine}
          </p>
        ) : null}
        <MonoLabel size="xs" tone="faint" style={{ display: "block", marginBottom: "var(--sf-space-16)" }}>
          Choose a plan
        </MonoLabel>
        <PlanOption
          id="annual"
          name="Annual"
          price="$17.49"
          sub="Per month, billed annually — save 30%"
          selected={variant === "annual"}
          onSelect={setVariant}
        />
        <PlanOption
          id="monthly"
          name="Monthly"
          price="$24.99"
          sub="Billed monthly"
          selected={variant === "monthly"}
          onSelect={setVariant}
        />
      </div>

      <div
        className="sf-fade-enter sf-fade-enter--delay-3"
        style={{ marginTop: "var(--sf-space-48)", display: "flex", alignItems: "center", gap: "var(--sf-space-16)", flexWrap: "wrap" }}
      >
        <Button variant="primary" onClick={handleStart}>Start</Button>
        <button type="button" onClick={onClose} className="sf-link-quiet">Not now ›</button>
      </div>
      </>
      ) : null}

      {/* J11 (2026-07-14): the money moment's silent fear — "what happens to my
          words if I don't pay?" — answered plainly, once. */}
      <p
        className="sf-fade-enter sf-fade-enter--delay-3"
        style={{ marginTop: "var(--sf-space-16)", fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)" }}
      >
        Your record stays yours either way — everything you've written lives on your
        device, subscription or not.
      </p>

      {error ? <p style={ERR}>{error}</p> : null}

      {/* Log in / sign up — relocated here from Settings (Arlin, June 23): the
          subscription surface is where account + access live, so logging in or
          signing up lands you in one place, not buried in Settings. */}
      <div className="sf-fade-enter sf-fade-enter--delay-3" style={{ marginTop: "var(--sf-space-64)" }}>
        <HairlineDivider />
        {/* AccountSection carries its own ACCOUNT label; this heading only
            earns its place for the signed-out ask. */}
        {!signedIn ? (
          <MonoLabel size="xs" tone="faint" style={{ display: "block", margin: "var(--sf-space-24) 0 var(--sf-space-16)" }}>
            Log in or sign up
          </MonoLabel>
        ) : <div style={{ height: "var(--sf-space-24)" }} />}
        {/* Recovery path (audit 2026-09-14): a paid subscriber on a new device
            has no install row; signing in with the email they paid with is how
            the account lookup finds the subscription. Say so, plainly. */}
        {!signedIn ? (
          <p
            style={{ margin: "0 0 var(--sf-space-16)", fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontSize: "14px", lineHeight: 1.6, color: "var(--sf-text-quiet)" }}
          >
            Already subscribed? Log in with the email you paid with and your access follows you here.
          </p>
        ) : null}
        <AccountSection onAuthChange={onAuthChange} onSubscribed={() => { try { onClose?.(); } catch { /* fine */ } }} />
      </div>
    </main>
  );
}
