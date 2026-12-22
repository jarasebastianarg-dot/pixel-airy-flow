import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { track } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { EMAIL } from "@/lib/seo";

/** What the visitor needs: one of the packages, or something else */
export type Need = "" | "identity" | "website" | "complete" | "other";

/**
 * Contact form. There is no server behind it yet, so it never says "sent":
 * it writes the email, opens the visitor's email app and tells them to send it.
 * The package cards choose `need`, so the parent holds it.
 */
export function ContactForm({
  need,
  onNeedChange,
}: {
  need: Need;
  onNeedChange: (need: Need) => void;
}) {
  const { t } = useLanguage();
  const f = t.form;
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const badName = name.trim().length < 2;
  const badEmail = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());

  const text = [
    `${f.name}: ${name.trim()}`,
    `${f.email}: ${email.trim()}`,
    need && `${f.need}: ${f.needs[need]}`,
    budget && `${f.budget}: ${f.budgets[Number(budget)]}`,
    message.trim() && `\n${message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    if (badName || badEmail) {
      (badName ? nameRef : emailRef).current?.focus();
      return;
    }
    track("contact_click", { method: "form", page: window.location.pathname });
    setReady(true);
    // Email line breaks are CRLF (RFC 6068)
    const body = encodeURIComponent(text.replace(/\n/g, "\r\n"));
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${body}`;
  }

  async function onCopy() {
    if (!(await copyText(text))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      // Without JavaScript the browser still opens an email, and no data goes into the address bar
      action={`mailto:${EMAIL}`}
      method="post"
      encType="text/plain"
      className="grid items-start gap-[18px] sm:grid-cols-2"
    >
      <Field
        label={f.name}
        error={tried && badName ? f.errorName : ""}
        errorId="contact-name-error"
      >
        <input
          ref={nameRef}
          className="brand-field"
          type="text"
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={tried && badName}
          aria-describedby={tried && badName ? "contact-name-error" : undefined}
        />
      </Field>
      <Field
        label={f.email}
        error={tried && badEmail ? f.errorEmail : ""}
        errorId="contact-email-error"
      >
        <input
          ref={emailRef}
          className="brand-field"
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={tried && badEmail}
          aria-describedby={tried && badEmail ? "contact-email-error" : undefined}
        />
      </Field>
      <Field label={f.need}>
        <select
          className="brand-field"
          name="need"
          value={need}
          onChange={(e) => onNeedChange(e.target.value as Need)}
        >
          <option value="">{f.needPlaceholder}</option>
          {Object.entries(f.needs).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </Field>
      <Field label={f.budget}>
        <select
          className="brand-field"
          name="budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="">{f.budgetPlaceholder}</option>
          {f.budgets.map((label, i) => (
            <option key={label} value={i}>
              {label}
            </option>
          ))}
        </select>
      </Field>
      <Field label={f.message} className="sm:col-span-2">
        <textarea
          className="brand-field resize-y"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        <button type="submit" className="brand-cta">
          {f.submit}
          <ArrowRight aria-hidden className="h-5 w-5" />
        </button>
        <p className="flex-[1_1_220px] text-[15px] leading-normal text-muted-foreground">
          {f.note}
        </p>
      </div>

      <div role="status" className="sm:col-span-2">
        {ready ? (
          <div className="flex flex-col items-start gap-3 rounded-3xl border border-input p-6 md:p-8">
            <p className="brand-display text-2xl leading-tight">{f.readyTitle}</p>
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              {f.readyBody} <span className="break-all text-foreground">{EMAIL}</span>
            </p>
            <button
              type="button"
              data-track="copy_message"
              onClick={onCopy}
              className="brand-link inline-flex min-h-11 cursor-pointer items-center gap-2 text-[17px]"
            >
              {copied ? (
                <Check aria-hidden className="h-4 w-4" />
              ) : (
                <Copy aria-hidden className="h-4 w-4" />
              )}
              {copied ? f.copied : f.copy}
            </button>
          </div>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  errorId,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`flex min-w-0 flex-col gap-2.5 text-base text-muted-foreground ${className}`}>
      {label}
      {children}
      {error ? (
        <span id={errorId} role="alert" className="text-[15px] text-accent-1">
          {error}
        </span>
      ) : null}
    </label>
  );
}
