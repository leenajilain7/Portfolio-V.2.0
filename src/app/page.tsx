"use client";

import { useState } from "react";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];
const videoPath = "/videos/leena-hero.mp4";

function CharacterStage() {
  return (
    <div className="character-stage" aria-label="Character video placeholder">
      <div className="stage-glow" />
      <div className="stage-orbit orbit-one" />
      <div className="stage-orbit orbit-two" />
      <div className="stage-note">
        <span className="note-dot" />
        <span>Thoughtful by design</span>
      </div>
      <video
        className="hero-video"
        src={videoPath}
        autoPlay
        muted
        loop
        playsInline
        aria-label="Leena’s animated character"
        onError={(event) => event.currentTarget.classList.add("video-unavailable")}
      />
      <div className="video-fallback" aria-hidden="true">
        <div className="fallback-halo" />
        <div className="fallback-spark spark-a">✳</div>
        <div className="fallback-spark spark-b">✦</div>
        <div className="fallback-caption"><span>YOUR STORY, IN MOTION</span><strong>Something lovely<br />is taking shape.</strong></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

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

      <section className="hero" aria-labelledby="hero-title">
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
        <div className="hero-visual"><CharacterStage /><div className="visual-index"><span>01</span><i /> A LITTLE INTRODUCTION</div></div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-arrow">↓</span><span className="bottom-location">BASED IN SRI LANKA <b>·</b> AVAILABLE FOR OPPORTUNITIES</span></div>
      </section>

      <section className="next-section" id="about"><p className="section-kicker">A DEVELOPER WITH A MOBILE-FIRST MINDSET</p><h2>Curious about how<br />good ideas <em>come alive.</em></h2><p>From the first sketch to the final interaction, I enjoy making technology feel intuitive, useful, and a little more human.</p></section>
      <div className="anchor-stubs" aria-hidden="true"><span id="skills"/><span id="experience"/><span id="projects"/><span id="contact"/></div>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Leena Jilain</span><span>MADE WITH CARE <b>✳</b></span></footer>
    </main>
  );
}
