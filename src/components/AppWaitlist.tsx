import { useState, type FormEvent } from "react";
import Accent from "./Accent";
import { track } from "../analytics/track";
import { useCopy } from "../locale/useLocale";

const INLINE_FORM_ID = "9454569";

export default function AppWaitlist() {
  const { app } = useCopy();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email || status === "sending") return;

    setStatus("sending");
    track("rp_waitlist_form_submit");

    try {
      const body = new FormData();
      body.append("email_address", email);
      await fetch(`https://app.kit.com/forms/${INLINE_FORM_ID}/subscriptions`, {
        method: "POST",
        body,
        mode: "no-cors",
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="app" className="app">
      <div className="wrap app__card">
        <div className="phone">
          <img src="/app-home.png" alt={app.screenAlt} />
        </div>
        <div className="app__copy">
          <span className="eyebrow eyebrow--muted">{app.eyebrow}</span>
          <h3>
            {app.titleBefore}
            <Accent>{app.titleAccent.accent}</Accent>
            {app.titleAccent.post}
          </h3>
          <p>{app.lede}</p>
        </div>
        <div id="waitlist" className="waitlist">
          {status === "success" ? (
            <div className="waitlist__success">
              <p className="waitlist__success-title">{app.successTitle}</p>
              <p className="waitlist__success-text">{app.successText}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="waitlist__row">
                <input
                  className="waitlist__input"
                  type="email"
                  name="email_address"
                  placeholder={app.emailPlaceholder}
                  aria-label={app.emailAriaLabel}
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onFocus={() => track("rp_waitlist_form_focus")}
                />
                <button
                  className="guide-buy guide-buy--secondary guide-buy--md"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? app.joining : app.join}
                </button>
              </div>
              {status === "error" && (
                <p className="waitlist__error" role="alert">
                  {app.error}
                </p>
              )}
              <p className="waitlist__note">{app.note}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
