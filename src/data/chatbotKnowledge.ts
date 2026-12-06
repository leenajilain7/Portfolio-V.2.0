import { achievements, certifications } from "@/data/certifications";
import { communityGalleries, leadershipRoles } from "@/data/leadership";
import { mediumArticles } from "@/data/articles";
import { portfolioProjects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export type KnowledgeTopic =
  | "personal" | "education" | "experience" | "skills" | "projects"
  | "leadership" | "certifications" | "writing" | "contact" | "career";

export type KnowledgeEntry = {
  id: string;
  topic: KnowledgeTopic;
  aliases: string[];
  answer: string;
  detail?: string;
  context?: string[];
  source: string;
};

import { resolvePortfolioQuestion } from "@/lib/portfolioAssistant.mjs";

/**
 * The portfolio assistant's small, local knowledge index. Portfolio sections
 * are sourced from their existing data modules; personal/interview facts are
 * curated below from Leena's supplied interview notes and the visible profile.
 * Never add private contact details here.
 */
export const chatbotKnowledge: KnowledgeEntry[] = [
  {
    id: "name",
    topic: "personal",
    aliases: ["name", "full name", "what is her name", "what is leena's name", "what's her name"],
    answer: "Her name is Leena Jilain.",
    source: "Portfolio identity",
  },
  {
    id: "identity",
    topic: "personal",
    aliases: ["who is leena", "tell me about leena", "tell me about yourself", "introduce leena", "background", "about her", "personal introduction", "professional identity", "software developer", "what does she do"],
    answer: "Her name is Leena Jilain. She is an Information Technology student at SLIIT with professional experience in mobile app development. She is especially interested in building useful software and continuing to grow as a developer.",
    detail: "Leena is originally from Badulla, Sri Lanka. She is pursuing a BSc (Hons) in Information Technology at the Sri Lanka Institute of Information Technology (SLIIT). She began her professional career at QuickMan as a Mobile Developer Intern, later progressing to Associate Flutter Mobile Developer. Her main interest is mobile application development, and she is expanding her skills in native iOS development with Swift and SwiftUI.",
    source: "Supplied interview notes; About, Hero, and Experience sections",
  },
  {
    id: "hometown",
    topic: "personal",
    aliases: ["hometown", "where is leena from", "where is she from", "where from", "originally from", "where born", "where raised", "born or raised", "which part of sri lanka", "badulla", "location", "which town", "what town", "town does she come from", "originally belong", "country", "which country", "what country", "where does she come from"],
    answer: "Leena is originally from Badulla, Sri Lanka.",
    context: ["badulla"],
    source: "Supplied interview preparation notes",
  },
  {
    id: "interests",
    topic: "personal",
    aliases: ["interests", "hobbies", "what does she enjoy", "what does she like", "passions", "personal interests", "what is she interested in"],
    answer: "Leena is especially interested in mobile application development. She also enjoys exploring new technologies, solving problems, and sharing what she learns through technical writing.",
    source: "About and Technical Writing sections; supplied interview notes",
  },
  {
    id: "education",
    topic: "education",
    aliases: ["education", "educational background", "academic background", "university", "where study", "where studying", "where does she study", "what does she study", "degree", "undergraduate", "undergrad", "bsc", "sliit", "school", "field of study", "what is she studying", "qualification", "qualifications", "academic progress", "academic achievement", "academic achievements", "award", "awards"],
    answer: "Leena is pursuing a BSc (Hons) in Information Technology at the Sri Lanka Institute of Information Technology (SLIIT).",
    detail: "Her Information Technology studies cover areas such as programming, software engineering, databases, web and mobile development, and software projects. Her interview notes also highlight teamwork and communication learned through group projects.",
    context: ["sliit", "degree"],
    source: "Hero section and supplied interview preparation notes",
  },
  {
    id: "academic-achievements",
    topic: "education",
    aliases: ["academic award", "academic awards", "university award", "academic achievement", "academic achievements", "scholarship", "honor", "honours", "honors"],
    answer: achievements.length ? achievements.map((achievement) => `${achievement.title} — ${achievement.organization} (${achievement.year})`).join("; ") : "There are no academic awards listed in Leena’s portfolio at the moment.",
    source: "Achievements section data",
  },
  {
    id: "experience",
    topic: "experience",
    aliases: ["experience", "professional experience", "work history", "employment", "where work", "where did she work", "where has she worked", "company", "companies", "first job", "job", "career", "quickman", "intern", "mobile developer", "associate developer", "previous employer", "previous company", "previous position", "previous job", "job titles", "promotion history", "promoted", "responsibilities", "work responsibilities", "what was her role", "what did she do at work", "what did she do professionally"],
    answer: "Leena has professional experience in mobile app development at QuickMan (Pvt) Ltd. She joined as a Mobile Developer Intern and later progressed to Associate Flutter Mobile Developer.",
    detail: "At QuickMan, Leena developed Flutter and Dart features, implemented responsive interfaces from Figma designs, integrated REST APIs, fixed and tested bugs, and collaborated in an Agile team using GitHub and Jira. Her work supported a business app for merchants and customers, including inventory, payments, product reviews, and team-member workflows.",
    context: ["quickman"],
    source: "Experience and Projects sections; supplied interview preparation notes",
  },
  {
    id: "quickman-technology",
    topic: "experience",
    aliases: ["technologies at work", "work technologies", "technology at quickman", "what did she use there", "tools at work", "quickman tech stack", "api", "flutter at work", "testing tools", "postman", "git", "github", "jira", "figma", "work stack", "tools did she use", "which technologies at quickman"],
    answer: "At QuickMan, Leena mainly used Flutter and Dart. She also worked with REST APIs, Git and GitHub, Jira, Postman, and Figma.",
    context: ["quickman"],
    source: "Experience section and supplied interview preparation notes",
  },
  {
    id: "quickman-app",
    topic: "experience",
    aliases: ["quickman app", "quickman application", "business management app", "merchant app", "inventory at work", "role in quickman", "what did she build at quickman", "responsibility at quickman", "work responsibilities quickman", "what features did she develop", "rest api integration", "responsive ui", "bug fixing", "previous responsibilities"],
    answer: "Leena worked on QuickMan’s business management mobile app for merchants and customers, contributing to Flutter screens and workflows for inventory, payments, product reviews, and team-member management.",
    context: ["quickman"],
    source: "Projects and Experience sections",
  },
  {
    id: "skills",
    topic: "skills",
    aliases: [
      "skills", "technical skills", "technologies", "tech stack", "programming languages", "frameworks", "what can she code", "what languages", "web development", "frontend technologies", "frontend", "backend technologies", "backend", "mobile development", "mobile technologies", "database", "databases", "development tools", "testing tools", "cloud technologies", "deployment", "testing", "server technologies",
      ...skillCategories.flatMap((category) => category.skills.flatMap(({ name }) => [
        name,
        `does she know ${name.toLowerCase()}`,
        `experience with ${name.toLowerCase()}`,
        `familiar with ${name.toLowerCase()}`,
      ])),
    ],
    answer: `Leena's skills span mobile development (${skillCategories.find((c) => c.id === "mobile-development")?.skills.map((s) => s.name).join(", ")}), web development (${skillCategories.find((c) => c.id === "web-development")?.skills.map((s) => s.name).join(", ")}), backend and databases, and tools such as Git, GitHub, Postman, Jira, Figma, Xcode, and Android Studio.`,
    detail: skillCategories.map((category) => `${category.title}: ${category.skills.map((skill) => skill.name).join(", ")}`).join(". "),
    source: "Skills section data",
  },
  ...portfolioProjects.filter((project) => project.group !== "empty").map((project) => ({
    id: `project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    topic: "projects" as const,
    aliases: [project.name, project.name.replace(/\s+(mobile application|app|site|project)$/i, ""), `${project.name} project`, `${project.name} technologies`, `${project.name} github`, ...(project.repository ? [project.repository, `github.com/leenajilain7/${project.repository}`] : [])],
    answer: `${project.name}: ${project.description} Technologies listed: ${project.technologies.join(", ")}.${project.repository ? ` Repository: github.com/leenajilain7/${project.repository}.` : ""}${project.note ? ` ${project.note}` : ""}`,
    context: [project.name, ...project.technologies],
    source: "Projects section data",
  })),
  {
    id: "projects-summary",
    topic: "projects",
    aliases: ["projects", "what has she developed", "what has she built", "mobile apps", "mobile applications", "project list", "show projects", "tell me about her projects", "project names", "current portfolio project", "current portfolio", "portfolio project", "latest portfolio", "github projects", "repositories", "github repositories", "open source work"],
    answer: `The portfolio includes ${portfolioProjects.filter((project) => project.group === "featured").map((project) => project.name).join(", ")}, plus other web, mobile, design, and open-source repository work. The Projects section has the descriptions and available links.`,
    context: [],
    source: "Projects section data",
  },
  {
    id: "project-technologies",
    topic: "projects",
    aliases: ["project technologies", "technologies in her projects", "technologies she used in projects", "tech stack for projects"],
    answer: `Technologies vary across projects. Examples include ${portfolioProjects.filter((project) => project.group === "featured").map((project) => `${project.name}: ${project.technologies.join(", ")}`).join("; ")}.`,
    context: [],
    source: "Projects section data",
  },
  {
    id: "leadership",
    topic: "leadership",
    aliases: ["leadership", "leadership experience", "leadership positions", "student leadership", "community", "extracurricular", "student community", "mozilla", "mozilla campus club", "mozilla experience", "treasurer", "foss", "sliit foss", "ieee", "editorial team", "design team", "volunteer", "position responsibilities", "community involvement", "events", "community photographs", "handover"],
    answer: `Leena has been involved with the Mozilla Campus Club of SLIIT, the SLIIT FOSS Community, and IEEE. Her listed roles include ${leadershipRoles.map((role) => `${role.title} at ${role.organization}${role.period ? ` (${role.period})` : ""}`).join("; ")}.`,
    context: ["mozilla", "foss", "leadership"],
    source: "Leadership section data",
  },
  ...leadershipRoles.map((role, index) => ({
    id: `leadership-role-${index}`,
    topic: "leadership" as const,
    aliases: [role.title, role.organization, `${role.title} ${role.organization}`, `${role.organization} role`, `${role.organization} position`],
    answer: `${role.title} at ${role.organization}${role.period ? ` (${role.period})` : ""}.`,
    source: "Leadership section data",
  })),
  ...communityGalleries.map((gallery) => ({
    id: `community-gallery-${gallery.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    topic: "leadership" as const,
    aliases: [gallery.organization, `${gallery.organization} photographs`, `${gallery.organization} events`, `${gallery.organization} gallery`, ...gallery.photos.map((photo) => photo.caption)],
    answer: `${gallery.organization} gallery: ${gallery.photos.map((photo) => photo.caption).join(", ")}. These captions describe the photos shown in the portfolio; no additional event dates or responsibilities are listed here.`,
    source: "Leadership event photo captions",
  })),
  {
    id: "certifications",
    topic: "certifications",
    aliases: ["certificates", "certifications", "credentials", "courses", "achievements", "aws certificate", "azure certificate", "learning certificates", "what certifications does she have", "certificate names", "issuing organizations", "certificate dates", "completion dates", "professional credentials"],
    answer: certifications.length ? `The portfolio lists ${certifications.length} certificates, including ${certifications.slice(0, 5).map((certificate) => certificate.name).join("; ")}. Open Certifications & Achievements and choose “See All Certificates” to browse the collection.` : "There are no certificates listed in the portfolio yet.",
    detail: certifications.map((certificate) => `${certificate.name}${certificate.issuer ? ` — ${certificate.issuer}` : ""}${certificate.date ? ` (${certificate.date})` : ""}`).join("; "),
    source: "Certifications section data",
  },
  {
    id: "achievements",
    topic: "certifications",
    aliases: ["achievements", "awards", "certifications and achievements", "academic achievements", "recognition", "honors", "honours"],
    answer: achievements.length ? achievements.map((achievement) => `${achievement.title} — ${achievement.organization} (${achievement.year})`).join("; ") : "The portfolio currently lists certificates and learning milestones, but no separate awards or academic achievements.",
    source: "Achievements and Certifications section data",
  },
  {
    id: "strengths",
    topic: "personal",
    aliases: ["strengths", "three words", "describe her", "describe leena", "personality", "responsible", "adaptable", "hardworking", "quick learner"],
    answer: "Leena describes herself as responsible, adaptable, and hardworking. She also values problem-solving, teamwork, and learning new things.",
    source: "Supplied interview preparation notes",
  },
  {
    id: "motivation",
    topic: "personal",
    aliases: ["motivation", "motivates her", "what motivates", "interests", "passionate", "enjoy", "why software", "hobbies", "what does she like", "what does she enjoy", "collaboration interests"],
    answer: "Leena is motivated by learning, solving real problems, contributing to a team, and seeing a project make progress. She is especially interested in mobile app development.",
    source: "About section and supplied interview preparation notes",
  },
  {
    id: "career-goals",
    topic: "career",
    aliases: ["career goals", "future goals", "what job looking for", "looking for a job", "looking for work", "career aspirations", "five years", "5 years", "software engineer", "why hire", "why should we hire", "target roles", "career interests", "professional goals", "what type of job", "what role is she looking for", "opportunities", "collaboration"],
    answer: "Leena is looking for an opportunity to apply her development experience, learn from experienced teammates, contribute to real projects, and continue growing as a software developer. Her long-term goal is to become a well-rounded software engineer.",
    source: "Supplied interview preparation notes",
  },
  {
    id: "writing",
    topic: "writing",
    aliases: ["articles", "technical writing", "medium", "what has she written", "blog", "writing"],
    answer: `Leena shares writing on Medium. Featured topics include ${mediumArticles.slice(0, 4).map((article) => article.title).join("; ")}. See Technical Writing for the full list.`,
    source: "Technical Writing section data",
  },
  {
    id: "contact",
    topic: "contact",
    aliases: ["contact", "email", "reach", "connect", "hire", "linkedin", "github", "medium profile", "social links"],
    answer: "You can connect with Leena on LinkedIn at linkedin.com/in/leena-jilain, explore her work on GitHub at github.com/leenajilain7, or read her writing on Medium at medium.com/@leenajilain604. The Contact section also has a message form.",
    source: "Contact section and supplied professional profile links",
  },
];

export type PortfolioAnswer = { text: string; topic?: KnowledgeTopic; entryId?: string };

/** Local synonym and keyword retrieval; no visitor text leaves the browser. */
export function answerPortfolioQuestion(question: string, previousEntryId?: string): PortfolioAnswer {
  return resolvePortfolioQuestion(question, previousEntryId, chatbotKnowledge, skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)));
}
