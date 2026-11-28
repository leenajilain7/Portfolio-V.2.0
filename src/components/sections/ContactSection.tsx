"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type ContactField = "name" | "email" | "subject" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const contactLinks = [
  { label: "GitHub", detail: "Explore my work", href: "https://github.com/leenajilain7", mark: "GH" },
  { label: "Medium", detail: "Read my writing", href: "https://medium.com/@leenajilain604", mark: "M" },
];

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactForm(event.currentTarget);
    setHasSubmitted(true);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback("Please review the highlighted fields.");
      return;
    }

    setFeedback("Your details are valid, but message delivery is not configured yet. Please use one of the contact links above to get in touch.");
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    setFeedback("");
    if (hasSubmitted) setErrors(validateContactForm(event.currentTarget));
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-content">
        <div className="contact-intro">
          <p className="section-kicker">LET&apos;S CONNECT</p>
          <h2 id="contact-title">Have a project<br /><em>in mind?</em></h2>
          <p className="contact-lead">I&apos;m always glad to connect about thoughtful software, mobile development, and new opportunities. Choose a profile below to reach me there.</p>

          <div className="contact-links" aria-label="Contact profiles">
            {contactLinks.map((link) => (
              <a className="contact-link-card" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
                <span className="contact-link-mark" aria-hidden="true">{link.mark}</span>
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

        <form className="contact-form" onSubmit={handleSubmit} noValidate onChange={handleChange}>
          <div className="contact-form-heading">
            <p className="section-kicker">SEND A NOTE</p>
            <h3>Start a conversation</h3>
            <p>Fill in the details below. The form checks your entries, but sending messages is not set up yet.</p>
          </div>

          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
              {errors.name && <small className="field-error" id="contact-name-error">{errors.name}</small>}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
              {errors.email && <small className="field-error" id="contact-email-error">{errors.email}</small>}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} />
              {errors.subject && <small className="field-error" id="contact-subject-error">{errors.subject}</small>}
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
              {errors.message && <small className="field-error" id="contact-message-error">{errors.message}</small>}
            </div>
          </div>

          <div className="contact-form-footer">
            <button className="contact-submit" type="submit">Check message <span aria-hidden="true">↗</span></button>
            <p className="contact-feedback" role={Object.keys(errors).length ? "alert" : "status"} aria-live="polite">{feedback}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
