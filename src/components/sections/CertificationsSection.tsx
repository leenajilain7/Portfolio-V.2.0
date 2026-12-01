"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { achievements, certifications, type Certification } from "@/data/certifications";

function CertificationCard({
  certificate,
  onPreview,
}: {
  certificate: Certification;
  onPreview: (certificate: Certification) => void;
}) {
  const imageAlt = certificate.name + " certificate" + (certificate.issuer ? " issued by " + certificate.issuer : "");

  return (
    <article className="certification-card">
      <div className="certification-card-media">
        {certificate.thumbnail ? (
          <button
            className="certification-card-image-button"
            type="button"
            onClick={() => onPreview(certificate)}
            aria-label={"Open larger preview of " + certificate.name + " certificate"}
          >
            <Image
              src={certificate.thumbnail}
              alt={imageAlt}
              fill
              sizes="(max-width: 600px) 88vw, (max-width: 900px) 44vw, (max-width: 1200px) 30vw, 22vw"
            />
            <span className="certification-card-view" aria-hidden="true">View certificate <span>↗</span></span>
          </button>
        ) : (
          <div className="certification-card-image-unavailable" aria-label="Certificate image unavailable">
            <span className="certification-card-glyph" aria-hidden="true">✳</span>
            <span>Certificate image unavailable</span>
          </div>
        )}
      </div>

      <div className="certification-card-content">
        <div className="certification-card-meta">
          <span>{certificate.issuer ?? "Certification"}</span>
          <span aria-hidden="true">↗</span>
        </div>
        <h3>{certificate.name}</h3>
        {certificate.date && <time className="certification-card-date">{certificate.date}</time>}
        {certificate.description && <p className="certification-card-description">{certificate.description}</p>}
        {certificate.proof && (
          <a className="certification-card-link" href={certificate.proof} target="_blank" rel="noopener noreferrer">
            View original PDF <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function CertificationsSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);
  const previewRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = previewRef.current;
    if (selectedCertificate && dialog && !dialog.open) dialog.showModal();
  }, [selectedCertificate]);

  function closePreview() {
    previewRef.current?.close();
    setSelectedCertificate(null);
  }

  const imageAlt = selectedCertificate
    ? selectedCertificate.name + " certificate" + (selectedCertificate.issuer ? " issued by " + selectedCertificate.issuer : "")
    : "";

  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="certifications-content">
        <div className="certifications-heading-row">
          <div className="section-heading certifications-heading">
            <p className="section-kicker">LEARNING &amp; DEVELOPMENT</p>
            <h2 id="certifications-title">Certifications &amp;<br /><em>Achievements</em></h2>
            <p>A collection of courses and learning milestones gathered along the way.</p>
          </div>
        </div>

        <div className="certification-grid" id="certification-grid" aria-label="Certifications and achievements">
          {certifications.map((certificate) => (
            <CertificationCard
              key={certificate.name}
              certificate={certificate}
              onPreview={setSelectedCertificate}
            />
          ))}

          {achievements.map((achievement) => (
            <article className="certification-card certification-card-achievement" key={achievement.title}>
              <div className="certification-card-media">
                <div className="certification-card-image-unavailable" aria-label="Achievement image unavailable">
                  <span className="certification-card-glyph" aria-hidden="true">✳</span>
                  <span>Achievement image unavailable</span>
                </div>
              </div>
              <div className="certification-card-content">
                <div className="certification-card-meta">
                  <span>Academic recognition</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <h3>{achievement.title}</h3>
                <p className="certification-card-issuer">{achievement.organization}</p>
                <time className="certification-card-date">{achievement.year}</time>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        className="certificate-preview"
        ref={previewRef}
        aria-label={selectedCertificate ? selectedCertificate.name + " certificate preview" : "Certificate preview"}
        onClose={() => setSelectedCertificate(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
      >
        {selectedCertificate?.thumbnail && selectedCertificate && (
          <div className="certificate-preview-inner">
            <button className="certificate-preview-close" type="button" onClick={closePreview} aria-label="Close certificate preview">×</button>
            <Image src={selectedCertificate.thumbnail} alt={imageAlt} fill sizes="96vw" />
          </div>
        )}
      </dialog>
    </section>
  );
}
