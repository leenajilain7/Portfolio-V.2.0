import Image from "next/image";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TechnicalWritingSection } from "@/components/sections/TechnicalWritingSection";
import { HeroSection } from "@/components/HeroSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <RevealOnScroll>
      <SiteHeader />
      <HeroSection />
      <section className="about-section" id="about" aria-labelledby="about-title" data-reveal>
        <div className="section-inner about-inner">
          <figure className="about-photo-frame">
            <Image
              className="about-photo"
              src="/images/leena-profile.jpg"
              alt="Portrait of Leena Jilain"
              width={1200}
              height={1600}
              sizes="(max-width: 760px) 88vw, (max-width: 1160px) 38vw, 420px"
            />
            <figcaption className="about-photo-caption">
              <span>LEENA JILAIN</span>
              <span>SLIIT · CLASS OF 2026</span>
            </figcaption>
          </figure>
          <div className="about-copy">
            <div className="section-heading">
              <p className="section-kicker">01 / A LITTLE ABOUT ME</p>
              <h2 id="about-title">Curious by nature.<br /><em>Developer by choice.</em></h2>
            </div>
            <div className="about-content">
              <p className="about-lead">{`I'm a Software Developer passionate about building meaningful digital experiences. My primary experience is in mobile application development, and I enjoy exploring different technologies, solving problems and continuously improving my development skills.`}</p>
              <div className="about-notes">
                <p>My work has also introduced me to full-stack and web development projects, giving me a broader view of how thoughtful products come together.</p>
                <p>I enjoy exploring new tools and sharing what I learn through technical writing and knowledge sharing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="section-inner experience-inner">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">02 / PROFESSIONAL EXPERIENCE</p>
            <h2 id="experience-title">Growing through<br /><em>hands-on work.</em></h2>
            <p className="section-subtitle">Shipping production mobile features, integrating APIs, and collaborating in Agile teams.</p>
          </div>
          <div className="experience-card" data-reveal>
            <div className="company-heading">
              <span className="company-mark">Q</span>
              <div>
                <h3>QuickMan (Pvt) Ltd</h3>
                <p>Career progression</p>
              </div>
              <span className="company-badge">PROMOTED</span>
            </div>
            <div className="timeline">
              <article className="timeline-role" data-reveal>
                <span className="timeline-dot" />
                <p className="role-label">7 SEP – 3 NOV · CAREER PROGRESSION</p>
                <h4>Associate Flutter Mobile Developer</h4>
                <p className="role-description">Promoted from the internship position and continued contributing to Flutter mobile application development.</p>
              </article>
              <article className="timeline-role" data-reveal>
                <span className="timeline-dot" />
                <p className="role-label">7 MAR – 7 SEP · INTERNSHIP</p>
                <h4>Mobile Developer Intern</h4>
                <ul>
                  <li>Developed mobile features with Flutter and Dart, implementing responsive UI from Figma designs.</li>
                  <li>Integrated REST APIs and contributed to inventory, payment, feedback and team management modules.</li>
                  <li>Supported integration testing and debugging, collaborating through Git, GitHub, Jira and Agile Scrum.</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="education-section" id="education" aria-labelledby="education-title">
        <div className="section-inner education-inner">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">03 / EDUCATION</p>
            <h2 id="education-title">Learning for<br /><em>what comes next.</em></h2>
          </div>
          <div className="education-stack">
            <article className="education-card" data-reveal>
              <div className="education-icon" aria-hidden="true">✳</div>
              <div className="education-copy">
                <p className="education-status"><span /> CURRENTLY STUDYING</p>
                <h3>BSc (Hons) in Information Technology</h3>
                <p>Sri Lanka Institute of Information Technology <span className="institution-short">(SLIIT)</span></p>
              </div>
              <span className="education-arrow" aria-hidden="true">↗</span>
            </article>
          </div>
        </div>
      </section>
      <LeadershipSection />
      <CertificationsSection />
      <SkillsSection />
      <ProjectsSection />
      <TechnicalWritingSection />
      <ContactSection />
      <footer className="site-footer"><span>© {new Date().getFullYear()} Leena Jilain</span><span>MADE WITH CARE <b>✳</b></span></footer>
    </RevealOnScroll>
  );
}
