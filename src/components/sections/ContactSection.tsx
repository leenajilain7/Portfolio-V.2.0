"use client";

import emailjs from "@emailjs/browser";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

type ContactField = "name" | "email" | "subject" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const contactLinks = [
  { label: "GitHub", detail: "Explore my work", href: "https://github.com/leenajilain7", icon: "github" },
  { label: "LinkedIn", detail: "Connect professionally", href: "https://www.linkedin.com/in/leena-jilain/", icon: "linkedin" },
  { label: "Medium", detail: "Read my writing", href: "https://medium.com/@leenajilain604", icon: "medium" },
] as const;

function ProfileIcon({ icon }: { icon: (typeof contactLinks)[number]["icon"] }) {
  if (icon === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.08 1.16a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.16 3.08-1.16.61 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" /></svg>;
  }

  if (icon === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" /></svg>;
  }

  return <span className="contact-link-medium-mark" aria-hidden="true">M</span>;
}

function validateContactForm(form: HTMLFormElement): ContactErrors {
  const data = new FormData(form);
  const errors: ContactErrors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const subject = String(data.get("subject") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (!subject) errors.subject = "Please enter a subject.";
  if (!message) errors.message = "Please enter a message.";

  return errors;
}

export function ContactSection() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const sendingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const nextErrors = validateContactForm(event.currentTarget);
    setHasSubmitted(true);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback("Please review the highlighted fields.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFeedback("Email delivery is not configured in this build. Please use GitHub or Medium to get in touch.");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const templateParams = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    sendingRef.current = true;
    setIsSending(true);
    setFeedback("Sending your message…");

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      if (response.status !== 200) throw new Error("Email service returned an unsuccessful response.");

      form.reset();
      setErrors({});
      setFeedback("Your message has been sent successfully. Thanks for reaching out!");
    } catch {
      setFeedback("Your message could not be sent. Please try again; your entries have been kept. You can also reach me through GitHub or Medium.");
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    setFeedback("");
    if (hasSubmitted) setErrors(validateContactForm(event.currentTarget));
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-content">
        <div className="contact-intro" data-reveal>
          <p className="section-kicker">09 / LET&apos;S CONNECT</p>
          <h2 id="contact-title">Have a project<br /><em>in mind?</em></h2>
          <p className="contact-lead">I&apos;m always glad to connect about thoughtful software, mobile development, and new opportunities. Choose a profile below to reach me there.</p>

          <div className="contact-links" aria-label="Contact profiles">
            {contactLinks.map((link) => (
              <a className="contact-link-card" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
                <span className={`contact-link-mark contact-link-mark-${link.icon}`}><ProfileIcon icon={link.icon} /></span>
                <span className="contact-link-copy"><strong>{link.label}</strong><small>{link.detail}</small></span>
                <span className="contact-link-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className="resume-card">
            <div className="resume-mark" aria-hidden="true">CV</div>
            <div className="resume-copy"><strong>Resume</strong><span>Leena Jilain · PDF</span></div>
            <a className="resume-view" href="/documents/leena-jilain-resume.pdf" target="_blank" rel="noopener noreferrer">View</a>
            <a className="resume-download" href="/documents/leena-jilain-resume.pdf" download>Download <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate onChange={handleChange} aria-busy={isSending} data-reveal>
          <div className="contact-form-heading">
            <p className="section-kicker">SEND A NOTE</p>
            <h3>Start a conversation</h3>
            <p>Your message will be sent through the configured contact service.</p>
          </div>

          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" autoComplete="name" required disabled={isSending} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
              {errors.name && <small className="field-error" id="contact-name-error">{errors.name}</small>}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" required disabled={isSending} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
              {errors.email && <small className="field-error" id="contact-email-error">{errors.email}</small>}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" required disabled={isSending} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} />
              {errors.subject && <small className="field-error" id="contact-subject-error">{errors.subject}</small>}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} required disabled={isSending} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
              {errors.message && <small className="field-error" id="contact-message-error">{errors.message}</small>}
            </div>
          </div>

          <div className="contact-form-footer">
            <button className="contact-submit" type="submit" disabled={isSending} aria-disabled={isSending} data-sending={isSending || undefined}>
              {isSending ? "Sending…" : "Send message"} {!isSending && <span aria-hidden="true">↗</span>}
            </button>
            <p
              className="contact-feedback"
              data-state={isSending ? "sending" : errors.name || errors.email || errors.subject || errors.message ? "error" : feedback.startsWith("Your message has been sent") ? "success" : feedback ? "error" : "idle"}
              role={Object.keys(errors).length ? "alert" : "status"}
              aria-live="polite"
            >{feedback}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
