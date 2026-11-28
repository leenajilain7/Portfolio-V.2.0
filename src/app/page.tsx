"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const links = ["About", "Education", "Experience", "Writing", "Skills", "Projects", "Contact"];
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
    <main id="home">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Leena Jilain, home"><span className="wordmark-mark">L</span><span>leena<span className="wordmark-dot">.</span></span></a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{link}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" ref={heroRef} aria-labelledby="hero-title">
        <CharacterStage videoRef={videoRef} />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> SOFTWARE DEVELOPER <span className="eyebrow-star">✳</span></div>
          <h1 id="hero-title">LEENA<br /><span>JILAIN</span><span className="title-period">.</span></h1>
          <p className="hero-tagline">Building meaningful digital<br className="desktop-break" /> experiences through code.</p>
          <p className="hero-intro">Hi, I&apos;m Leena, a Software Developer passionate about building meaningful digital experiences. I enjoy creating mobile applications and exploring technologies that solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">View My Projects <span aria-hidden="true">↗</span></a>
            <a className="button-secondary" href="#contact">Contact Me <span aria-hidden="true">↗</span></a>
          </div>
          <div className="social-links" aria-label="Social links">
            <span>FIND ME ON</span><a href="#github" aria-label="GitHub link placeholder">GitHub <span>↗</span></a><i /> <a href="#linkedin" aria-label="LinkedIn link placeholder">LinkedIn <span>↗</span></a>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-arrow">↓</span><span className="bottom-location">BASED IN SRI LANKA <b>·</b> AVAILABLE FOR OPPORTUNITIES</span></div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="section-heading"><p className="section-kicker">A LITTLE ABOUT ME</p><h2 id="about-title">Curious by nature.<br/><em>Developer by choice.</em></h2></div>
        <div className="about-content"><p className="about-lead">{`I'm a Software Developer passionate about building meaningful digital experiences. My primary experience is in mobile application development, and I enjoy exploring different technologies, solving problems and continuously improving my development skills.`}</p><div className="about-notes"><p>My work has also introduced me to full-stack and web development projects, giving me a broader view of how thoughtful products come together.</p><p>I enjoy exploring new tools and sharing what I learn through technical writing and knowledge sharing.</p></div></div>
      </section>
      <section className="experience-section" id="experience" aria-labelledby="experience-title"><div className="section-heading"><p className="section-kicker">PROFESSIONAL EXPERIENCE</p><h2 id="experience-title">Growing through<br/><em>hands-on work.</em></h2></div><div className="experience-card"><div className="company-heading"><span className="company-mark">Q</span><div><h3>QuickMan (Pvt) Ltd</h3><p>Career progression</p></div></div><div className="timeline"><article className="timeline-role"><span className="timeline-dot"/><p className="role-label">STARTED HERE</p><h4>Mobile Developer Intern</h4><ul><li>Developed mobile features with Flutter and Dart, implementing responsive UI from Figma designs.</li><li>Integrated REST APIs and contributed to inventory, payment, feedback and team management modules.</li><li>Supported integration testing and debugging, collaborating through Git, GitHub, Jira and Agile Scrum.</li></ul></article><article className="timeline-role"><span className="timeline-dot"/><p className="role-label">CAREER PROGRESSION · APPROX. 2 MONTHS</p><h4>Associate Flutter Mobile Developer</h4><p className="role-description">Promoted from the internship position and continued contributing to Flutter mobile application development.</p></article></div></div></section>
      <section className="education-section" id="education" aria-labelledby="education-title"><div className="section-heading"><p className="section-kicker">EDUCATION</p><h2 id="education-title">Learning for<br/><em>what comes next.</em></h2></div><article className="education-card"><div className="education-icon" aria-hidden="true">✳</div><div><p className="education-status"><span/> CURRENTLY STUDYING</p><h3>BSc (Hons) in Information Technology</h3><p>Sri Lanka Institute of Information Technology <span className="institution-short">(SLIIT)</span></p></div><span className="education-arrow" aria-hidden="true">↗</span></article></section>
      <section className="writing-section" id="writing" aria-labelledby="writing-title"><div className="writing-copy"><p className="section-kicker">IDEAS ARE BETTER WHEN SHARED</p><h2 id="writing-title">Technical Writing<br/><em>&amp; Knowledge Sharing</em></h2><p>Beyond writing code, I enjoy sharing knowledge and exploring ideas through technical writing. I publish articles about software development, technology and other skills, documenting useful insights and concepts along the way.</p><a className="button-primary" href="https://medium.com/@leenajilain604" target="_blank" rel="noreferrer">Read My Articles <span aria-hidden="true">↗</span></a></div><a className="medium-card" href="https://medium.com/@leenajilain604" target="_blank" rel="noreferrer" aria-label="Visit Leena Jilain on Medium"><span className="medium-logo" aria-hidden="true">M</span><span className="medium-label">PUBLISHING ON</span><strong>Medium</strong><span className="medium-profile">medium.com/@leenajilain604 <b aria-hidden="true">↗</b></span><span className="medium-topics">Software development <i/> Technology <i/> Skills</span></a></section>
      <div className="anchor-stubs" aria-hidden="true"><span id="skills"/><span id="projects"/><span id="contact"/></div>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Leena Jilain</span><span>MADE WITH CARE <b>✳</b></span></footer>
    </main>
  );
}
