"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const links = ["About", "Experience", "Projects", "Leadership", "Certifications", "Skills", "Writing", "Contact"];

type ThemeMode = "dark" | "light";

const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

function getThemeSnapshot(): ThemeMode {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): ThemeMode {
  return "dark";
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function toggleTheme() {
    const nextTheme: ThemeMode = getThemeSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(themeChangeEvent));
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }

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
      <div className="header-controls">
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={theme === "light"}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z" />
            </svg>
          )}
          <span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
