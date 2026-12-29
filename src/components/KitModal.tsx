import { useState, useEffect, useRef, useCallback, type FormEvent, type MouseEvent } from "react";
import { track } from "../analytics/track";
import { useCopy } from "../locale/useLocale";

const MODAL_FORM_ID = "9454542";

interface KitModalProps {
  open: boolean;
  onClose: () => void;
}

export default function KitModal({ open, onClose }: KitModalProps) {
  if (!open) return null;
  return <KitModalDialog onClose={onClose} />;
}

function KitModalDialog({ onClose }: { onClose: () => void }) {
  const { modal } = useCopy();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 100);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleBackdropClick = useCallback(
    (e: MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || status === "sending") return;

    setStatus("sending");
    track("rp_modal_form_submit");

    try {
      const body = new FormData();
      body.append("email_address", email);

      await fetch(
        `https://app.kit.com/forms/${MODAL_FORM_ID}/subscriptions`,
        { method: "POST", body, mode: "no-cors" }
      );

      setStatus("success");
      track("rp_modal_form_success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="kit-modal-overlay" onClick={handleBackdropClick}>
      <div className="kit-modal-container" role="dialog" aria-modal="true">
        <button
          className="kit-modal-close"
          onClick={onClose}
          aria-label={modal.closeAriaLabel}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        </button>

        <div className="kit-modal-body">
          {status === "success" ? (
            <div className="kit-modal-success">
              <div className="kit-modal-success__icon">&#10003;</div>
              <h2 className="kit-modal-success__title">{modal.successTitle}</h2>
              <p className="kit-modal-success__text">{modal.successText}</p>
              <button
                type="button"
                className="kit-modal-success__close"
                onClick={onClose}
              >
                {modal.successClose}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="kit-modal-form">
              <h2 className="kit-modal-form__title">{modal.title}</h2>
              <p className="kit-modal-form__sub">{modal.sub}</p>

              <div className="kit-modal-form__field">
                <input
                  ref={inputRef}
                  type="email"
                  name="email_address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={modal.emailPlaceholder}
                  aria-label={modal.emailAriaLabel}
                  autoComplete="email"
                  required
                  className="kit-modal-form__input"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="kit-modal-form__submit"
              >
                {status === "sending" ? modal.joining : modal.join}
              </button>

              {status === "error" && (
                <p className="kit-modal-form__error">{modal.error}</p>
              )}

              <p className="kit-modal-form__disclaimer">{modal.disclaimer}</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
