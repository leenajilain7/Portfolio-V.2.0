"use client";

import { useEffect, useRef, useState } from "react";

const links = ["About", "Experience", "Education", "Leadership", "Certifications", "Skills", "Projects", "Writing", "Contact"];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = [
      document.getElementById("home"),
      ...links.map((link) => document.getElementById(link.toLowerCase())),
    ].filter((target): target is HTMLElement => target !== null);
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
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function closeMenuAt(linkId: string) {
    setMenuOpen(false);
    setActiveSection(linkId);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Leena Jilain, home" aria-current={activeSection === "home" ? "page" : undefined} onClick={() => closeMenuAt("home")}>
        <span className="wordmark-mark">L</span><span>leena<span className="wordmark-dot">.</span></span>
      </a>
      <nav id="main-navigation" className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        {links.map((link) => {
          const id = link.toLowerCase();
          return <a key={link} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => closeMenuAt(id)}>{link}</a>;
        })}
        <a className="nav-contact" href="#contact" aria-current={activeSection === "contact" ? "location" : undefined} onClick={() => closeMenuAt("contact")}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </nav>
      <button ref={toggleRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
    </header>
  );
}
