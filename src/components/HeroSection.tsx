"use client";

import { useEffect, useRef, useState } from "react";
import { mediumArticles } from "@/data/articles";
import { certifications } from "@/data/certifications";
import { portfolioProjects } from "@/data/projects";

const videoPath = "/videos/leena-hero.mp4";
const documentedProjectsCount = portfolioProjects.filter(
  (project) => project.group === "featured" || project.group === "more",
).length;

export function HeroSection() {
  const [muted, setMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    if (!hero || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let heroVisible = false;

    const syncPlayback = () => {
      if (!heroVisible || reducedMotion.matches) {
        video.pause();
        return;
      }
      if (video.paused) {
        void video.play().catch(() => {
          // Autoplay can be denied by browser settings; the static fallback remains available.
        });
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      syncPlayback();
    }, { threshold: [0, 0.1] });

    observer.observe(hero);
    reducedMotion.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef} aria-labelledby="hero-title">
      <div className="character-stage" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          src={videoPath}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onPlay={() => setVideoPlaying(true)}
          onPause={() => setVideoPlaying(false)}
          onLoadedData={(event) => event.currentTarget.classList.add("video-ready")}
          onCanPlay={(event) => event.currentTarget.classList.add("video-ready")}
          onError={(event) => event.currentTarget.classList.add("video-unavailable")}
        />
        <div className="video-fallback" />
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-status" data-hero-enter="eyebrow">
            <span className="status-pulse" aria-hidden="true" />
            <span>SOFTWARE DEVELOPER · SRI LANKA</span>
          </div>
          <h1 id="hero-title" data-hero-enter="heading">
            LEENA<br />
            <span>JILAIN</span><span className="title-period">.</span>
          </h1>
          <p className="hero-tagline" data-hero-enter="description">
            Building <em>meaningful</em> digital<br className="desktop-break" /> experiences through code.
          </p>
          <p className="hero-intro" data-hero-enter="intro">
            Software Developer passionate about mobile application development, full-stack systems, and exploring technologies that solve real-world problems.
          </p>
          <div className="hero-actions" data-hero-enter="actions">
            <a className="button-primary" href="#projects">Explore Selected Work <span aria-hidden="true">↗</span></a>
            <a className="button-secondary" href="#contact">Contact Me <span aria-hidden="true">↗</span></a>
            <a className="hero-profile-link" href="#about">About Me <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-stage-meta">
          <button className="video-sound-toggle" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Turn video sound on" : "Mute video"} aria-pressed={!muted}>
            {muted ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4 6 6m0-6-6 6"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 3a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/></svg>}
            <span>{muted ? "Sound off" : "Sound on"}</span>
            <span className="sr-only">Video is {videoPlaying ? "playing" : "paused"}</span>
          </button>
        </div>
      </div>

      <div className="hero-metrics-bar" aria-label="Portfolio highlights">
        <div className="hero-metric">
          <span className="hero-metric-label">01 · EXPERIENCE</span>
          <strong>Associate Flutter Developer</strong>
        </div>
        <div className="hero-metric">
          <span className="hero-metric-label">02 · EDUCATION</span>
          <strong>BSc (Hons) IT · SLIIT</strong>
        </div>
        <div className="hero-metric">
          <span className="hero-metric-label">03 · REPOSITORIES</span>
          <strong>{documentedProjectsCount} Documented Projects</strong>
        </div>
        <div className="hero-metric">
          <span className="hero-metric-label">04 · CREDENTIALS &amp; WRITING</span>
          <strong>{certifications.length} Certs · {mediumArticles.length} Articles</strong>
        </div>
      </div>
    </section>
  );
}
