"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { communityGalleries, leadershipRoles, type CommunityPhoto } from "@/data/leadership";

const linkedInUrl = "https://www.linkedin.com/in/leena-jilain/";
type PreviewPhoto = CommunityPhoto & { caption: string };

export function LeadershipSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<PreviewPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedPhoto || dialog.open) return;
    dialog.showModal();
  }, [selectedPhoto]);

  function closePreview() {
    dialogRef.current?.close();
    setSelectedPhoto(null);
  }

  return (
    <section className="leadership-section" id="leadership" aria-labelledby="leadership-title">
      <div className="leadership-content">
        <div className="section-heading leadership-heading" data-reveal>
          <p className="section-kicker">COMMUNITY & LEADERSHIP</p>
          <h2 id="leadership-title">Leadership &amp;<br /><em>Extracurricular Activities</em></h2>
          <p className="leadership-intro">Contributing to student communities through committee and team roles.</p>
          <a className="leadership-profile-link" href={linkedInUrl} target="_blank" rel="noopener noreferrer">
            <span className="linkedin-mark" aria-hidden="true">in</span> View LinkedIn profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="leadership-timeline" aria-label="Leadership and extracurricular roles">
          {leadershipRoles.map((role) => (
            <article className={`leadership-role-card${role.featured ? " leadership-role-featured" : ""}`} key={`${role.organization}-${role.title}`} data-reveal>
              <span className="leadership-role-marker" aria-hidden="true" />
              <div className="leadership-role-copy">
                <p className="activity-type">{role.featured ? "LEADERSHIP" : "EXTRACURRICULAR"}</p>
                <h3>{role.title}</h3>
                <p className="leadership-role-organization">{role.organization}</p>
                <dl className="leadership-role-dates">
                  <div><dt>Start</dt><dd>{role.startDate}</dd></div>
                  <div><dt>End</dt><dd>{role.endDate}</dd></div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="community-galleries">
          {communityGalleries.map((gallery) => (
            <div className="community-gallery" key={gallery.organization}>
              <div className="gallery-heading" data-reveal><h3>{gallery.organization}</h3></div>
              <div className="community-photo-grid">
                {gallery.photos.map((photo, index) => (
                  <button className="community-photo-card" type="button" key={photo.src} onClick={() => setSelectedPhoto({ ...photo, alt: `${gallery.organization}. ${photo.alt}`, caption: `Photograph ${String(index + 1).padStart(2, "0")}` })} aria-label={`Open ${gallery.organization} photograph ${index + 1}`} data-reveal>
                    <span className="community-photo-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 680px) 88vw, (max-width: 1000px) 43vw, 360px" /></span>
                    <span className="community-photo-caption"><span>Photograph {String(index + 1).padStart(2, "0")}</span><b aria-hidden="true">↗</b></span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog className="photo-preview" ref={dialogRef} aria-label="Community photograph preview" onClose={() => setSelectedPhoto(null)} onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}>
        {selectedPhoto && <div className="photo-preview-inner">
          <button className="photo-preview-close" type="button" onClick={closePreview} aria-label="Close photograph preview">×</button>
          <Image src={selectedPhoto.src} alt={selectedPhoto.alt} fill sizes="96vw" />
          <p>{selectedPhoto.caption}</p>
        </div>}
      </dialog>
    </section>
  );
}
