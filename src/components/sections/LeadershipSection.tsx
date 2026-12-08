"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { communityGalleries, leadershipRoles } from "@/data/leadership";

const allCommunityPhotos = communityGalleries.flatMap((gallery) =>
  gallery.photos.map((photo) => ({
    ...photo,
    organization: gallery.organization,
  })),
);

export function LeadershipSection() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const currentPhoto = selectedPhotoIndex !== null ? allCommunityPhotos[selectedPhotoIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || selectedPhotoIndex === null || dialog.open) return;
    dialog.showModal();
  }, [selectedPhotoIndex]);

  function closePreview() {
    dialogRef.current?.close();
    setSelectedPhotoIndex(null);
  }

  function movePreview(direction: -1 | 1) {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + direction + allCommunityPhotos.length) % allCommunityPhotos.length);
  }

  return (
    <section className="leadership-section" id="leadership" aria-labelledby="leadership-title">
      <div className="leadership-content">
        <div className="section-heading leadership-heading" data-reveal>
          <p className="section-kicker">04 / COMMUNITY &amp; LEADERSHIP</p>
          <h2 id="leadership-title">Leadership &amp;<br /><em>Extracurricular Activities</em></h2>
          <p className="leadership-intro">Contributing to student communities through committee and team roles.</p>
        </div>

        <div className="leadership-list" aria-label="Leadership and extracurricular roles">
          {leadershipRoles.map((role, index) => (
            <article className={`leadership-row${role.featured ? " leadership-row-featured" : ""}`} key={`${role.organization}-${role.title}`} data-reveal>
              <div className="leadership-row-meta">
                <span className="leadership-row-index">{String(index + 1).padStart(2, "0")}</span>
                <p className="activity-type">
                  <span className="leadership-role-marker" aria-hidden="true" />
                  {role.featured ? "LEADERSHIP" : "EXTRACURRICULAR"}
                </p>
              </div>
              <div className="leadership-row-main">
                <h3>{role.title}</h3>
                <p className="leadership-role-organization">{role.organization}</p>
              </div>
              <div className="leadership-row-aside">
                {role.milestone && <p className="leadership-role-milestone">{role.milestone}</p>}
                {role.period && <p className="leadership-role-period">{role.period}</p>}
              </div>
            </article>
          ))}
        </div>

        <div className="community-galleries">
          <div className="community-gallery">
            <div className="gallery-heading" data-reveal><h3>Beyond Academics</h3></div>
            <div className="community-photo-grid">
              {allCommunityPhotos.map((photo, index) => (
                <button className="community-photo-card" type="button" key={photo.src} onClick={() => setSelectedPhotoIndex(index)} aria-label={`View ${photo.caption} from ${photo.organization}`} data-reveal>
                  <span className="community-photo-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 360px" /></span>
                  <span className="community-photo-caption"><span>{photo.caption}</span><b aria-hidden="true">↗</b></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <dialog
        className="photo-preview"
        ref={dialogRef}
        aria-label={currentPhoto ? `${currentPhoto.organization} photo gallery` : "Community photograph preview"}
        onClose={() => setSelectedPhotoIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); movePreview(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); movePreview(1); }
        }}
      >
        {currentPhoto && selectedPhotoIndex !== null && <div className="photo-preview-inner">
          <button className="photo-preview-close" type="button" onClick={closePreview} aria-label="Close photograph preview">×</button>
          <Image src={currentPhoto.src} alt={`${currentPhoto.organization}. ${currentPhoto.alt}`} fill sizes="96vw" />
          <div className="photo-preview-footer">
            <p>{currentPhoto.caption}</p>
            <div className="photo-preview-navigation" aria-label="Photo navigation">
              <button type="button" onClick={() => movePreview(-1)} aria-label="Previous photograph">←</button>
              <span>{String(selectedPhotoIndex + 1).padStart(2, "0")} / {String(allCommunityPhotos.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => movePreview(1)} aria-label="Next photograph">→</button>
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
