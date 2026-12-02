"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { communityGalleries, leadershipRoles } from "@/data/leadership";

const linkedInUrl = "https://www.linkedin.com/in/leena-jilain/";
type PhotoSelection = { galleryIndex: number; photoIndex: number };

export function LeadershipSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoSelection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const currentGallery = selectedPhoto ? communityGalleries[selectedPhoto.galleryIndex] : null;
  const currentPhoto = currentGallery?.photos[selectedPhoto?.photoIndex ?? 0] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedPhoto || dialog.open) return;
    dialog.showModal();
  }, [selectedPhoto]);

  function closePreview() {
    dialogRef.current?.close();
    setSelectedPhoto(null);
  }

  function movePreview(direction: -1 | 1) {
    if (!selectedPhoto || !currentGallery) return;
    const photoIndex = (selectedPhoto.photoIndex + direction + currentGallery.photos.length) % currentGallery.photos.length;
    setSelectedPhoto({ ...selectedPhoto, photoIndex });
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
              <div className="leadership-role-copy">
                <p className="activity-type"><span className="leadership-role-marker" aria-hidden="true" />{role.featured ? "LEADERSHIP" : "EXTRACURRICULAR"}</p>
                <h3>{role.title}</h3>
                <p className="leadership-role-organization">{role.organization}</p>
                <p className="leadership-role-period">{role.period ?? "Dates not listed in available records"}</p>
                {role.milestone && <p className="leadership-role-milestone">{role.milestone}</p>}
              </div>
              {role.photo && <button
                className="leadership-role-photo"
                type="button"
                onClick={() => setSelectedPhoto({ galleryIndex: role.photo!.galleryIndex, photoIndex: role.photo!.photoIndex })}
                aria-label={`View ${role.photo.alt}`}
              >
                <Image src={role.photo.src} alt={role.photo.alt} fill sizes="(max-width: 600px) 88vw, (max-width: 900px) 42vw, 440px" />
                <span>View handover photo <b aria-hidden="true">↗</b></span>
              </button>}
            </article>
          ))}
        </div>

        <div className="community-galleries">
          {communityGalleries.map((gallery, galleryIndex) => (
            <div className={`community-gallery${galleryIndex === 0 ? " community-gallery-mozilla" : " community-gallery-foss"}`} key={gallery.organization}>
              <div className="gallery-heading" data-reveal><h3>{gallery.organization}</h3></div>
              <div className="community-photo-grid">
                {gallery.photos.map((photo, index) => (
                  <button className="community-photo-card" type="button" key={photo.src} onClick={() => setSelectedPhoto({ galleryIndex, photoIndex: index })} aria-label={`View ${photo.caption} from ${gallery.organization}`} data-reveal>
                    <span className="community-photo-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 360px" /></span>
                    <span className="community-photo-caption"><span>{photo.caption}</span><b aria-hidden="true">↗</b></span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog
        className={`photo-preview${selectedPhoto?.galleryIndex === 1 ? " photo-preview-foss" : " photo-preview-mozilla"}`}
        ref={dialogRef}
        aria-label={currentGallery ? `${currentGallery.organization} photo gallery` : "Community photograph preview"}
        onClose={() => setSelectedPhoto(null)}
        onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); movePreview(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); movePreview(1); }
        }}
      >
        {currentPhoto && selectedPhoto && currentGallery && <div className="photo-preview-inner">
          <button className="photo-preview-close" type="button" onClick={closePreview} aria-label="Close photograph preview">×</button>
          <Image src={currentPhoto.src} alt={`${currentGallery.organization}. ${currentPhoto.alt}`} fill sizes="96vw" />
          <div className="photo-preview-footer">
            <p>{currentPhoto.caption}</p>
            <div className="photo-preview-navigation" aria-label="Photo navigation">
              <button type="button" onClick={() => movePreview(-1)} aria-label="Previous photograph">←</button>
              <span>{String(selectedPhoto.photoIndex + 1).padStart(2, "0")} / {String(currentGallery.photos.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => movePreview(1)} aria-label="Next photograph">→</button>
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
