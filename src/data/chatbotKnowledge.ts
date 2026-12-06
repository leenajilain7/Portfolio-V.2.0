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
    answer: `${project.name}: ${project.description} Technologies listed: ${project.technologies.join(", ")}.${project.repository ? ` Repository: github.com/leenajilain7/${project.repository}.` : ""}${project.liveUrl ? ` Live site: ${project.liveUrl}.` : ""}${project.note ? ` ${project.note}` : ""}`,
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
    aliases: ["strengths", "biggest strengths", "what are her strengths", "three words", "describe her", "describe leena", "personality", "responsible", "adaptable", "hardworking", "quick learner", "attention to detail", "learn quickly"],
    answer: "Leena's strengths include learning quickly, adapting to new challenges, and paying close attention to detail. She values problem-solving, teamwork, and writing clean, maintainable code.",
    source: "Supplied interview preparation notes",
  },
  {
    id: "weakness",
    topic: "personal",
    aliases: ["weakness", "weaknesses", "biggest weakness", "what is her weakness", "what are her weaknesses", "area to improve", "areas to improve", "one area she is improving", "time management", "perfectionism", "spends too long on details"],
    answer: "One area Leena is working to improve is time management when balancing several tasks. She can spend longer than necessary polishing small details, so she is practicing clearer priorities, goals, and deadlines to keep work moving while maintaining quality.",
    source: "Supplied interview preparation PDFs",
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
    aliases: ["career goals", "future goals", "what job looking for", "looking for a job", "looking for work", "career aspirations", "five years", "5 years", "software engineer", "target roles", "career interests", "professional goals", "what type of job", "what role is she looking for", "opportunities", "collaboration"],
    answer: "Leena's short-term goal is to grow as a mobile application developer, building on her React Native and Flutter experience. Over time, she hopes to design and build scalable, user-friendly applications, take on more responsibility, and keep learning.",
    source: "Supplied interview preparation notes",
  },
  {
    id: "why-hire",
    topic: "career",
    aliases: ["why hire", "why should we hire", "why should you hire her", "what makes her a good fit", "why is she a good candidate"],
    answer: "Leena enjoys building mobile apps and learning through hands-on work. She brings experience creating user-friendly interfaces, working with app state and validation, and integrating APIs, along with curiosity, persistence, and a willingness to ask questions and improve.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "position-interest",
    topic: "career",
    aliases: ["interested in this position", "why this position", "why interested in the role", "why does she want this role", "what interests her about this position"],
    answer: "The role fits Leena's interest in mobile development and gives her a chance to apply what she has learned, contribute to real projects, and grow alongside experienced developers in a collaborative team.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "company-interest",
    topic: "career",
    aliases: ["why work for this company", "why this company", "why does she want to work there", "what kind of company is she looking for"],
    answer: "Leena is interested in teams that value collaboration, quality, and continuous learning, where she can take responsibility, contribute to meaningful work, and develop professionally.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "pressure",
    topic: "personal",
    aliases: ["handle pressure", "working under pressure", "how does she handle stress", "manage stress", "tight deadlines"],
    answer: "Leena handles pressure by staying organized, focusing on one task at a time, and breaking larger work into manageable steps. She prioritizes deadlines, investigates problems methodically, and communicates when she needs clarification or feedback.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "teamwork",
    topic: "leadership",
    aliases: ["teamwork", "team work", "working in a team", "team collaboration", "experience with teamwork", "how does she collaborate", "working with others"],
    answer: "Leena has worked with teammates on university projects and student communities. She values agreeing on requirements, dividing work clearly, sharing progress, and supporting the team to meet deadlines.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "feedback",
    topic: "personal",
    aliases: ["handle feedback", "handle criticism", "constructive criticism", "how does she respond to feedback", "receiving feedback"],
    answer: "Leena treats constructive feedback as a chance to improve. She listens, asks questions when something is unclear, and applies suggestions step by step rather than taking feedback personally.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "initiative",
    topic: "personal",
    aliases: ["work independently", "take initiative", "independent work", "does she work independently", "self directed", "taking responsibility"],
    answer: "Leena is comfortable planning individual work, researching problems, and taking responsibility for completing tasks. In a team, she keeps people updated and asks for help when it is useful.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "mistakes-and-learning",
    topic: "personal",
    aliases: ["made a mistake", "mistake in a project", "what did she learn from a mistake", "learn from mistakes", "failed at something", "missed a deadline", "recover from failure"],
    answer: "Leena's preparation notes describe learning to take responsibility when something goes wrong, review what caused it, and make a practical change. For deadlines, that means planning earlier, breaking work into smaller tasks, and setting achievable goals.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "task-management",
    topic: "personal",
    aliases: ["manage multiple tasks", "manage assignments", "organize tasks", "prioritize tasks", "task management", "how does she plan work", "multiple projects at once"],
    answer: "Leena plans multiple tasks by prioritizing them, splitting larger assignments into smaller steps, and setting deadlines. Her notes mention using Trello to track progress and adjust the plan when needed.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "explain-technical",
    topic: "skills",
    aliases: ["explain technical ideas", "explain technology to non technical people", "communicate with non technical people", "simplify technical concepts", "technical communication"],
    answer: "Leena explains technical ideas in plain language, using examples, analogies, or visuals and breaking the topic into smaller steps so others can follow and contribute.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "api-basics",
    topic: "skills",
    aliases: ["what is an api", "define api", "application programming interface", "how do apis work", "how has she used apis"],
    answer: "An API is a defined way for software systems to communicate. Leena's notes describe using APIs to exchange data between an app and its backend, including requests for creating, reading, updating, and deleting information.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "rest-basics",
    topic: "skills",
    aliases: ["what is rest", "restful services", "explain rest api", "rest api methods", "get post put delete"],
    answer: "REST is a common approach for web services that use HTTP requests to work with resources. Typical methods include GET to read, POST to create, PUT to update, and DELETE to remove data.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "version-control",
    topic: "skills",
    aliases: ["what is version control", "why use git", "why is version control important", "git version history", "source control"],
    answer: "Version control tracks changes to code over time. Leena uses Git so she can review change history and collaborate without overwriting teammates' work.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "containers",
    topic: "skills",
    aliases: ["what are containers", "what is docker", "purpose of docker", "containerization"],
    answer: "Containers package an application with the dependencies it needs, helping it run consistently across environments. Leena's notes mention using Docker to containerize personal projects.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "deployment",
    topic: "skills",
    aliases: ["what is deployment", "deployment process", "how deploy applications", "where has she deployed"],
    answer: "Deployment makes an application available to users. Leena's notes describe building the app, preparing its production configuration, and deploying academic web projects with platforms such as Heroku and AWS.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "ci-cd",
    topic: "skills",
    aliases: ["what is ci cd", "ci/cd pipelines", "continuous integration", "continuous deployment", "github actions"],
    answer: "CI/CD automates steps such as checking, testing, and releasing code changes. Leena's interview notes mention using GitHub Actions to automate testing and deployment tasks.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "auth-basics",
    topic: "skills",
    aliases: ["authentication and authorization", "difference between authentication and authorization", "what is authentication", "what is authorization"],
    answer: "Authentication checks who a user is; authorization determines what that user can access or do. Leena's notes describe using JWT-based sessions and role-based access in projects.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "jwt",
    topic: "skills",
    aliases: ["what is jwt", "purpose of jwt tokens", "jwt token", "json web token"],
    answer: "A JWT is a signed token commonly used to carry claims between an application and server after sign-in. A server can use it to identify an authenticated session and check access on later requests.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "database-integration",
    topic: "skills",
    aliases: ["database integration", "integrate a database", "how does she use databases", "mongo db and mysql", "crud operations"],
    answer: "Leena's notes describe working with MongoDB and MySQL, using queries or data-access tools in a Node.js and Express backend to support CRUD operations.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "sql-vs-nosql",
    topic: "skills",
    aliases: ["difference between sql and nosql", "sql vs nosql", "when use sql", "when use nosql", "relational and non relational databases"],
    answer: "SQL databases organize structured data in related tables with defined schemas. NoSQL databases use models such as documents or key-value records and can suit more flexible data shapes. Leena has worked with MySQL and MongoDB.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "oop",
    topic: "skills",
    aliases: ["object oriented programming", "oop concepts", "explain oop", "classes and objects", "inheritance polymorphism encapsulation abstraction"],
    answer: "Object-oriented programming organizes software around objects created from classes. Common ideas include encapsulation, abstraction, inheritance, and polymorphism; for example, a base Product class could have specialized Clothing and Electronics types.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "testing",
    topic: "skills",
    aliases: ["why is testing important", "software testing", "manual testing", "automated testing", "testing experience", "selenium testing"],
    answer: "Testing checks that software behaves as expected and helps find defects early. Leena's interview notes mention manual and automated testing, including Postman and Selenium.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "test-cases",
    topic: "skills",
    aliases: ["what are test cases", "design test cases", "test case design", "edge cases", "negative scenarios"],
    answer: "A test case describes an input or condition and the expected result. Leena's notes say she starts from the requirements and checks normal behavior, edge cases, and negative scenarios.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "postman",
    topic: "skills",
    aliases: ["api testing tools", "how does she use postman", "what is postman used for", "test apis with postman"],
    answer: "Leena uses Postman to send API requests and inspect responses. Her notes also mention collections and automated checks as useful parts of API testing.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "dos-ddos",
    topic: "skills",
    aliases: ["what is dos", "what is ddos", "dos and ddos", "denial of service", "distributed denial of service"],
    answer: "A denial-of-service attack tries to overwhelm a service so legitimate users cannot reach it. A DDoS attack uses many sources at once, while a DoS attack may come from a single source.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "routing",
    topic: "skills",
    aliases: ["what is routing", "routing in applications", "react router", "react navigation", "screen navigation"],
    answer: "Routing connects a URL or navigation action to a page or screen. Leena's notes mention React Router for web routes and React Navigation for mobile screen transitions.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "state-management",
    topic: "skills",
    aliases: ["what is state management", "state management experience", "why is state management important", "redux"],
    answer: "State management keeps an app's changing data consistent across components and screens. Leena's notes mention using Redux to share state across React components.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "ai-ml",
    topic: "skills",
    aliases: ["what is ai ml", "what is artificial intelligence", "what is machine learning", "ai in real world applications", "machine learning applications"],
    answer: "AI and machine learning use algorithms or models to make predictions or perform tasks such as recommendations, image recognition, and language processing. Leena is interested in applying these ideas to personalized mobile experiences.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "ml-models",
    topic: "skills",
    aliases: ["what are models", "machine learning models", "what is a model in machine learning", "models in software"],
    answer: "In machine learning, a model is a learned representation used to make predictions or decisions. In software design, a model can also describe a system's structure or domain.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "code-quality",
    topic: "skills",
    aliases: ["code quality", "code maintainability", "ensure code quality", "clean maintainable code", "code reviews and tests"],
    answer: "Leena aims to keep code clear and maintainable through readable structure, Git history, code reviews, linting, and tests. Her preparation notes mention ESLint and unit tests as part of that process.",
    source: "Supplied interview preparation PDFs",
  },
  {
    id: "elder-bliss-interview",
    topic: "projects",
    aliases: ["Elder Bliss role", "her role in Elder Bliss", "Elder Bliss from start to finish", "Elder Bliss challenges", "what would she improve in Elder Bliss", "Elder Bliss full stack"],
    answer: "Leena's preparation notes describe her Elder Bliss contribution across the React frontend and Node.js, Express, and MongoDB backend. They mention authentication, role-based access, appointment management, dashboards, and PDF booking records.",
    context: ["Elder Bliss", "React", "Node.js", "Express", "MongoDB"],
    source: "Supplied interview preparation PDFs; portfolio project data",
  },
  {
    id: "password-generator-interview",
    topic: "projects",
    aliases: ["password generator", "password generator app", "password generator project", "react native password generator", "how does her password generator work"],
    answer: "Leena describes a React Native password-generator app with configurable complexity, a password-strength check, and a copy option. She used it to practice app state, validation, and interface interactions.",
    context: ["Password Generator", "React Native", "TypeScript"],
    source: "Supplied interview preparation PDFs",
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
