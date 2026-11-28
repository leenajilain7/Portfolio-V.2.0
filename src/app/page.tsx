"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TechnicalWritingSection } from "@/components/sections/TechnicalWritingSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";

const links = ["About", "Experience", "Education", "Leadership", "Certifications", "Skills", "Projects", "Writing", "Contact"];
const videoPath = "/videos/leena-hero.mp4";

function CharacterStage({ videoRef }: { videoRef: RefObject<HTMLVideoElement | null> }) {
  const [muted, setMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);

  function toggleSound() {
    setMuted((isMuted) => !isMuted);
  }

  return (
    <div className="character-stage" aria-label="Leena's introduction video">
      <video
        ref={videoRef}
        className="hero-video"
        src={videoPath}
        autoPlay
        muted={muted}
        loop
        playsInline
        aria-label={`Leena’s animated character, ${videoPlaying ? "playing" : "paused"}`}
        onPlay={() => setVideoPlaying(true)}
        onPause={() => setVideoPlaying(false)}
        onLoadedData={(event) => event.currentTarget.classList.add("video-ready")}
        onCanPlay={(event) => event.currentTarget.classList.add("video-ready")}
        onError={(event) => event.currentTarget.classList.add("video-unavailable")}
      />
      <div className="video-fallback" aria-hidden="true">
        <span>INTRODUCING LEENA</span>
      </div>
      <button className="video-sound-toggle" type="button" onClick={toggleSound} aria-label={muted ? "Turn video sound on" : "Mute video"} aria-pressed={!muted}>
        {muted ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4 6 6m0-6-6 6"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 3a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/></svg>}
        <span>{muted ? "Sound off" : "Sound on"}</span>
      </button>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    const targets = Array.from(root?.querySelectorAll<HTMLElement>("[data-reveal]") ?? []);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealObserver: IntersectionObserver | undefined;

    const revealAll = () => {
      root?.classList.remove("motion-ready");
      targets.forEach((target) => target.classList.add("is-revealed"));
    };

    const observeReveals = () => {
      revealObserver?.disconnect();
      if (reducedMotion.matches || typeof IntersectionObserver === "undefined") {
        revealAll();
        return;
      }

      targets.forEach((target) => target.classList.remove("is-revealed"));
      root?.classList.add("motion-ready");
      // Reveal anything already in view before observing future scroll entries.
      // This also covers pages opened directly at a section hash after browser
      // scroll restoration has already moved the viewport.
      targets.forEach((target) => {
        const bounds = target.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
          target.classList.add("is-revealed");
        }
      });
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

      targets.forEach((target) => revealObserver?.observe(target));
    };

    observeReveals();
    reducedMotion.addEventListener("change", observeReveals);

    return () => {
      revealObserver?.disconnect();
      reducedMotion.removeEventListener("change", observeReveals);
      root?.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const targets = [
      heroRef.current,
      ...links.map((link) => document.getElementById(link.toLowerCase())),
    ]
      .filter((target): target is HTMLElement => target !== null);
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: "-26% 0px -62% 0px", threshold: 0 });

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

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

      if (video.autoplay && video.paused) {
        void video.play().catch(() => {
          // The browser can still deny playback; keep its current state and sound preference.
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        syncPlayback();
      },
      { threshold: [0, 0.1] },
    );

    const handleMotionPreferenceChange = () => syncPlayback();
    observer.observe(hero);
    reducedMotion.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
      video.pause();
    };
  }, []);

  return (
    <main ref={mainRef}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Leena Jilain, home" aria-current={activeSection === "home" ? "page" : undefined} onClick={() => setActiveSection("home")}><span className="wordmark-mark">L</span><span>leena<span className="wordmark-dot">.</span></span></a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {links.map((link) => {
            const id = link.toLowerCase();
            return <a key={link} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => { setMenuOpen(false); setActiveSection(id); }}>{link}</a>;
          })}
          <a className="nav-contact" href="#contact" aria-current={activeSection === "contact" ? "location" : undefined} onClick={() => { setMenuOpen(false); setActiveSection("contact"); }}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="home" ref={heroRef} aria-labelledby="hero-title">
        <CharacterStage videoRef={videoRef} />
        <div className="hero-copy">
          <div className="eyebrow" data-hero-enter="eyebrow"><span className="eyebrow-line" /> SOFTWARE DEVELOPER <span className="eyebrow-star">✳</span></div>
          <h1 id="hero-title" data-hero-enter="heading">LEENA<br /><span>JILAIN</span><span className="title-period">.</span></h1>
          <p className="hero-tagline" data-hero-enter="description">Building meaningful digital<br className="desktop-break" /> experiences through code.</p>
          <p className="hero-intro" data-hero-enter="intro">Hi, I&apos;m Leena, a Software Developer passionate about building meaningful digital experiences. I enjoy creating mobile applications and exploring technologies that solve real-world problems.</p>
          <div className="hero-actions" data-hero-enter="actions">
            <a className="button-primary" href="#projects">View My Projects <span aria-hidden="true">↗</span></a>
            <a className="button-secondary" href="#contact">Contact Me <span aria-hidden="true">↗</span></a>
          </div>
          <div className="social-links" aria-label="Social links">
            <span>FIND ME ON</span><a href="https://github.com/leenajilain7" target="_blank" rel="noopener noreferrer" aria-label="Leena Jilain on GitHub">GitHub <span>↗</span></a><i /> <a href="https://www.linkedin.com/in/leena-jilain/" target="_blank" rel="noopener noreferrer" aria-label="Leena Jilain on LinkedIn">LinkedIn <span>↗</span></a>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-arrow">↓</span><span className="bottom-location">BASED IN SRI LANKA <b>·</b> AVAILABLE FOR OPPORTUNITIES</span></div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title" data-reveal>
        <figure className="about-photo-frame">
          <Image
            className="about-photo"
            src="/images/leena-profile.jpg"
            alt="Portrait of Leena Jilain"
            width={1200}
            height={1600}
            sizes="(max-width: 760px) 88vw, (max-width: 1160px) 38vw, 420px"
          />
        </figure>
        <div className="about-copy">
          <div className="section-heading"><p className="section-kicker">A LITTLE ABOUT ME</p><h2 id="about-title">Curious by nature.<br/><em>Developer by choice.</em></h2></div>
          <div className="about-content"><p className="about-lead">{`I'm a Software Developer passionate about building meaningful digital experiences. My primary experience is in mobile application development, and I enjoy exploring different technologies, solving problems and continuously improving my development skills.`}</p><div className="about-notes"><p>My work has also introduced me to full-stack and web development projects, giving me a broader view of how thoughtful products come together.</p><p>I enjoy exploring new tools and sharing what I learn through technical writing and knowledge sharing.</p></div></div>
        </div>
      </section>
      <section className="experience-section" id="experience" aria-labelledby="experience-title"><div className="section-heading" data-reveal><p className="section-kicker">PROFESSIONAL EXPERIENCE</p><h2 id="experience-title">Growing through<br/><em>hands-on work.</em></h2></div><div className="experience-card" data-reveal><div className="company-heading"><span className="company-mark">Q</span><div><h3>QuickMan (Pvt) Ltd</h3><p>Career progression</p></div></div><div className="timeline"><article className="timeline-role" data-reveal><span className="timeline-dot"/><p className="role-label">STARTED HERE</p><h4>Mobile Developer Intern</h4><ul><li>Developed mobile features with Flutter and Dart, implementing responsive UI from Figma designs.</li><li>Integrated REST APIs and contributed to inventory, payment, feedback and team management modules.</li><li>Supported integration testing and debugging, collaborating through Git, GitHub, Jira and Agile Scrum.</li></ul></article><article className="timeline-role" data-reveal><span className="timeline-dot"/><p className="role-label">CAREER PROGRESSION · APPROX. 2 MONTHS</p><h4>Associate Flutter Mobile Developer</h4><p className="role-description">Promoted from the internship position and continued contributing to Flutter mobile application development.</p></article></div></div></section>
      <section className="education-section" id="education" aria-labelledby="education-title"><div className="section-heading" data-reveal><p className="section-kicker">EDUCATION</p><h2 id="education-title">Learning for<br/><em>what comes next.</em></h2></div><article className="education-card" data-reveal><div className="education-icon" aria-hidden="true">✳</div><div><p className="education-status"><span/> CURRENTLY STUDYING</p><h3>BSc (Hons) in Information Technology</h3><p>Sri Lanka Institute of Information Technology <span className="institution-short">(SLIIT)</span></p></div><span className="education-arrow" aria-hidden="true">↗</span></article></section>
      <LeadershipSection />
      <CertificationsSection />
      <SkillsSection />
      <ProjectsSection />
      <TechnicalWritingSection />
      <ContactSection />
      <footer className="site-footer"><span>© {new Date().getFullYear()} Leena Jilain</span><span>MADE WITH CARE <b>✳</b></span></footer>
    </main>
  );
}
