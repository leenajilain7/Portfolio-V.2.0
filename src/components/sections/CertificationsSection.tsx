import Image from "next/image";
import { achievements, certifications } from "@/data/certifications";

export function CertificationsSection() {
  return (
    <section className="certifications-section" id="certifications" aria-labelledby="certifications-title">
      <div className="certifications-content">
        <div className="section-heading certifications-heading" data-reveal>
          <p className="section-kicker">LEARNING &amp; DEVELOPMENT</p>
          <h2 id="certifications-title">Certifications &amp;<br /><em>Achievements</em></h2>
          <p>Course completions and learning achievements, with uploaded certificates linked where available.</p>
        </div>
        <article className="achievement-highlight" data-reveal>
          <p className="activity-type">ACADEMIC RECOGNITION</p>
          <h3>{achievements[0].title}</h3>
          <p>{achievements[0].organization}</p>
          <time>{achievements[0].year}</time>
        </article>
        <div className="certification-grid">
          {certifications.map((certification) => {
            const content = <>
              {certification.thumbnail && <span className="certificate-thumbnail"><Image src={certification.thumbnail} alt={`Preview of the ${certification.name} certificate`} fill sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 360px" /></span>}
              <span className="certificate-proof" data-proof={certification.proof ? "available" : "listed"}>{certification.proof ? "OPEN ORIGINAL CERTIFICATE ↗" : "CV / LINKEDIN LISTED · NO FILE"}</span>
              <h3>{certification.name}</h3>
              <p>{certification.issuer}</p>
              {certification.date && <time>{certification.date}</time>}
            </>;

            return certification.proof ? (
              <a className="certification-card certification-card-linked" href={certification.proof} target="_blank" rel="noopener noreferrer" key={certification.name} aria-label={`Open certificate PDF: ${certification.name}`} data-reveal>
                {content}
              </a>
            ) : (
              <article className="certification-card" key={certification.name} data-reveal>
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
