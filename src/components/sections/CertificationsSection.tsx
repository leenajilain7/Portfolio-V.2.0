"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { achievements, certifications } from "@/data/certifications";

const AUTOPLAY_DELAY = 5000;

export function CertificationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDialogElement>(null);
  const activeCertificate = certifications[activeIndex];
  const pageCount = certifications.length;
  const nextCertificate = certifications[(activeIndex + 1) % pageCount];

  const goTo = useCallback((nextIndex: number, nextDirection: "next" | "previous") => {
    setDirection(nextDirection);
    setActiveIndex((nextIndex + pageCount) % pageCount);
  }, [pageCount]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.05 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const dialog = previewRef.current;
    if (previewOpen && dialog && !dialog.open) dialog.showModal();
  }, [previewOpen]);

  useEffect(() => {
    if (!autoplayEnabled || !isVisible || isHovered || hasFocus || prefersReducedMotion || previewOpen) return;

    const timer = window.setTimeout(() => {
      goTo(activeIndex + 1, "next");
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplayEnabled, goTo, hasFocus, isHovered, isVisible, prefersReducedMotion, previewOpen]);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || previewOpen) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      goTo(activeIndex + 1, "next");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      goTo(activeIndex - 1, "previous");
    }
  };

  function closePreview() {
    previewRef.current?.close();
    setPreviewOpen(false);
  }

  const progress = ((activeIndex + 1) / pageCount) * 100;
  const imageAlt = activeCertificate.name + " certificate" + (activeCertificate.issuer ? " issued by " + activeCertificate.issuer : "");

  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-title"
      ref={sectionRef}
    >
      <div className="certifications-content">
        <div className="section-heading certifications-heading">
          <p className="section-kicker">LEARNING &amp; DEVELOPMENT</p>
          <h2 id="certifications-title">Certificates &amp;<br /><em>Achievements</em></h2>
          <p>A collection of courses and learning milestones gathered along the way.</p>
        </div>

        <article className="achievement-highlight">
          <p className="activity-type">ACADEMIC RECOGNITION</p>
          <h3>{achievements[0].title}</h3>
          <p>{achievements[0].organization}</p>
          <time>{achievements[0].year}</time>
        </article>

        <div
          className="certificate-book-stack"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHasFocus(false);
            }
          }}
          onKeyDown={onKeyDown}
        >
            <div className={"certificate-book-next page-" + direction} key={activeIndex} aria-hidden="true">
            <span className="certificate-book-next-label">UP NEXT · {String(((activeIndex + 1) % pageCount) + 1).padStart(2, "0")}</span>
            <strong>{nextCertificate.name}</strong>
          </div>
          <div
            className="certificate-book"
            role="group"
            aria-roledescription="vertical certificate slideshow"
            aria-label="Certificate book. Use the up and down arrow keys to change pages."
            tabIndex={0}
          >
            <div className={"certificate-book-page page-" + direction} key={activeCertificate.name}>
              <div className="certificate-book-art">
                {activeCertificate.thumbnail ? (
                  <button
                    className="certificate-image-button"
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    aria-label={"Open larger preview of " + activeCertificate.name + " certificate"}
                  >
                    <Image
                      src={activeCertificate.thumbnail}
                      alt={imageAlt}
                      fill
                      priority
                      sizes="(max-width: 700px) 88vw, (max-width: 1050px) 82vw, 52vw"
                    />
                    <span className="certificate-zoom-hint" aria-hidden="true">View full certificate ↗</span>
                  </button>
                ) : (
                  <div className="certificate-image-unavailable" aria-label="Certificate image unavailable">
                    <span className="certificate-book-glyph" aria-hidden="true">✳</span>
                    <span>Certificate image unavailable</span>
                  </div>
                )}
              </div>

              <div className="certificate-book-details">
                <p className="certificate-page-label">CERTIFICATE {String(activeIndex + 1).padStart(2, "0")}</p>
                <h3>{activeCertificate.name}</h3>
                {activeCertificate.issuer && <p className="certificate-issuer">{activeCertificate.issuer}</p>}
                {activeCertificate.date && <p className="certificate-date"><span>Issued</span><time>{activeCertificate.date}</time></p>}
                {activeCertificate.description && <p className="certificate-description">{activeCertificate.description}</p>}
                {activeCertificate.proof && (
                  <a className="certificate-original-link" href={activeCertificate.proof} target="_blank" rel="noopener noreferrer">
                    View original PDF <span aria-hidden="true">↗</span>
                  </a>
                )}
                {!activeCertificate.proof && <p className="certificate-record-note">Listed on CV / LinkedIn · no certificate file available</p>}
              </div>
            </div>

            <div className="certificate-book-controls">
              <div className="certificate-control-row">
                <button
                  className="certificate-control-button"
                  type="button"
                  onClick={() => goTo(activeIndex - 1, "previous")}
                  aria-label="Previous certificate"
                >
                  <span aria-hidden="true">↑</span><span>Previous</span>
                </button>
                <button
                  className="certificate-play-button"
                  type="button"
                  onClick={() => setAutoplayEnabled((enabled) => !enabled)}
                  aria-label={autoplayEnabled ? "Pause certificate slideshow" : "Play certificate slideshow"}
                  aria-pressed={!autoplayEnabled}
                >
                  <span aria-hidden="true">{autoplayEnabled ? "Ⅱ" : "▶"}</span>
                  <span>{autoplayEnabled ? "Pause" : "Play"}</span>
                </button>
                <button
                  className="certificate-control-button"
                  type="button"
                  onClick={() => goTo(activeIndex + 1, "next")}
                  aria-label="Next certificate"
                >
                  <span>Next</span><span aria-hidden="true">↓</span>
                </button>
              </div>
              <div
                className="certificate-progress"
                role="progressbar"
                aria-label="Certificate book progress"
                aria-valuemin={1}
                aria-valuemax={pageCount}
                aria-valuenow={activeIndex + 1}
                aria-valuetext={"Page " + (activeIndex + 1) + " of " + pageCount}
              >
                <span style={{ width: progress + "%" }} />
              </div>
              <p className="certificate-page-count"><span>{String(activeIndex + 1).padStart(2, "0")}</span> / {String(pageCount).padStart(2, "0")}</p>
            </div>
          </div>
        </div>
      </div>

      <dialog
        className="certificate-preview"
        ref={previewRef}
        aria-label={activeCertificate.name + " certificate preview"}
        onClose={() => setPreviewOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
      >
        {activeCertificate.thumbnail && previewOpen && (
          <div className="certificate-preview-inner">
            <button className="certificate-preview-close" type="button" onClick={closePreview} aria-label="Close certificate preview">×</button>
            <Image src={activeCertificate.thumbnail} alt={imageAlt} fill sizes="96vw" />
          </div>
        )}
      </dialog>
    </section>
  );
}
