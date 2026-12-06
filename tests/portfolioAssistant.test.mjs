import test from "node:test";
import assert from "node:assert/strict";
import { resolvePortfolioQuestion } from "../src/lib/portfolioAssistant.mjs";

// Representative, public portfolio facts let the retrieval engine run under
// Node's built-in test runner without loading Next.js or private files.
const knowledge = [
  { id: "name", topic: "personal", aliases: ["name", "what is her name"], answer: "Her name is Leena Jilain." },
  { id: "hometown", topic: "personal", aliases: ["hometown", "where is leena from", "where is she from", "badulla", "which part of sri lanka", "which town", "what town", "originally belong", "country", "background"], answer: "Leena is originally from Badulla, Sri Lanka.", context: ["badulla"] },
  { id: "interests", topic: "personal", aliases: ["interests", "hobbies", "passions", "what does she enjoy"], answer: "Leena is interested in mobile development and learning new technologies." },
  { id: "strengths", topic: "personal", aliases: ["strengths", "three words", "describe her", "personality"], answer: "Leena describes herself as responsible, adaptable, and hardworking." },
  { id: "weakness", topic: "personal", aliases: ["weakness", "weaknesses", "area to improve", "one area she is improving", "time management", "perfectionism", "what are her weaknesses"], answer: "One area Leena is improving is time management when balancing several tasks. She is practicing clearer priorities, goals, and deadlines." },
  { id: "pressure", topic: "personal", aliases: ["handle pressure", "working under pressure", "manage stress"], answer: "Leena stays organized, breaks work into manageable steps, prioritizes deadlines, and communicates when she needs clarification." },
  { id: "feedback", topic: "personal", aliases: ["handle feedback", "handle criticism", "constructive criticism"], answer: "Leena listens, asks questions, and applies constructive feedback step by step." },
  { id: "api-basics", topic: "skills", aliases: ["what is an api", "define api", "how do apis work"], answer: "An API is a defined way for software systems to communicate." },
  { id: "project-password-generator", topic: "projects", aliases: ["password generator", "react native password generator"], answer: "Leena describes a React Native app with configurable complexity, a strength check, and a copy option." },
  { id: "education", topic: "education", aliases: ["education", "academic background", "where does she study", "where study", "study", "university", "degree", "undergraduate", "sliit", "field of study", "qualification", "academic progress"], answer: "Leena is pursuing a BSc (Hons) in Information Technology at SLIIT.", context: ["sliit", "degree"] },
  { id: "academic-achievements", topic: "education", aliases: ["academic awards", "academic achievements", "scholarship"], answer: "No academic awards are listed in the portfolio." },
  { id: "experience", topic: "experience", aliases: ["experience", "where did she work", "where has she worked", "first job", "job", "quickman", "position", "previous employer", "previous position", "job titles", "promotion history", "promoted", "responsibilities", "professional experience", "what did she do at work"], answer: "Leena worked at QuickMan as a Mobile Developer Intern and later Associate Flutter Mobile Developer.", detail: "At QuickMan, she built Flutter and Dart features, implemented responsive interfaces, integrated REST APIs, fixed and tested bugs, and collaborated in an Agile team.", context: ["quickman"] },
  { id: "quickman-technology", topic: "experience", aliases: ["technologies at work", "what did she use there", "tools at work", "work stack", "testing tools"], answer: "At QuickMan, Leena mainly used Flutter and Dart, as well as REST APIs, GitHub, Jira, Postman, and Figma.", context: ["quickman"] },
  { id: "project-elder-bliss", topic: "projects", aliases: ["Elder Bliss", "Elder Bliss project", "projects", "what projects has she developed", "project names", "github repositories", "current portfolio project"], answer: "Elder Bliss: A role-based adult care management system. Technologies listed: React, Node.js, Express, MongoDB. Repository: github.com/leenajilain7/adultcare.", context: ["Elder Bliss", "React", "Node.js"] },
  { id: "projects-summary", topic: "projects", aliases: ["projects", "what has she developed", "what has she built", "mobile applications", "project list", "current portfolio", "github projects"], answer: "The portfolio includes QuickMan Mobile Application, Elder Bliss, TaskFlow, FinMate, and other documented work." },
  { id: "skills", topic: "skills", aliases: ["skills", "technical skills", "programming languages", "frontend technologies", "frontend", "backend technologies", "backend", "mobile technologies", "databases", "development tools", "cloud technologies", "deployment", "frameworks", "React and Next.js experience"], answer: "Leena's listed skills include Flutter, Dart, Swift, SwiftUI, React, Next.js, Node.js, Express.js, MySQL, MongoDB, Git, Postman, Jira, and Figma." },
  { id: "leadership", topic: "leadership", aliases: ["leadership", "leadership experience", "leadership positions", "student communities", "mozilla", "mozilla campus club", "treasurer", "sliit foss", "foss", "community"], answer: "Leena has been involved with Mozilla Campus Club of SLIIT and SLIIT FOSS, including Treasurer and community team roles.", context: ["Mozilla", "FOSS", "leadership"] },
  { id: "leadership-role-0", topic: "leadership", aliases: ["treasurer", "mozilla campus club of sliit"], answer: "Treasurer at Mozilla Campus Club of SLIIT (May 2025 – Jul 2026)." },
  { id: "certifications", topic: "certifications", aliases: ["certificates", "certifications", "credentials", "certificate names", "issuing organizations", "certificate dates", "completion dates", "what certifications does she have"], answer: "The portfolio lists AWS SimuLearn, AWS Academy Cloud Foundations, Microsoft Learn, LinkedIn Learning, Cisco, SoloLearn, Simplilearn, and University of Moratuwa certificates.", detail: "AWS SimuLearn: Computing Solutions — AWS Training & Certification (2 August 2026)." },
  { id: "achievements", topic: "certifications", aliases: ["achievements", "awards", "recognition", "honors", "academic achievements"], answer: "The portfolio lists certificates and learning milestones, but no separate awards." },
  { id: "career-goals", topic: "career", aliases: ["career goals", "future goals", "looking for a job", "looking for work", "career aspirations", "target roles", "career interests", "professional goals", "what type of job", "opportunities", "collaboration", "what roles is she interested in"], answer: "Leena is looking for an opportunity to contribute to real software projects, learn from a team, and grow as a software developer." },
  { id: "contact", topic: "contact", aliases: ["contact", "reach", "connect", "hire", "linkedin", "github", "medium profile", "social links"], answer: "You can connect with Leena through LinkedIn, GitHub, or Medium, or use the portfolio Contact section." },
];
const skills = ["Flutter", "Dart", "Swift", "SwiftUI", "React", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB", "Git", "Postman", "Jira", "Figma", "Java", "Python"];
const answer = (q, previousId) => resolvePortfolioQuestion(q, previousId, knowledge, skills).text;

test("answers five personal-background phrasings", () => {
  for (const q of ["Where is she from?", "Which town does Leena come from?", "What's her hometown?", "Where does Leena originally belong to?", "Which part of Sri Lanka is she from?"]) assert.match(answer(q), /Badulla, Sri Lanka/);
});

test("answers five education phrasings", () => {
  for (const q of ["Where does she study?", "What degree is she following?", "What is her academic background?", "Is she an undergraduate?", "What is her field of study and university?"]) assert.match(answer(q), /Information Technology.*SLIIT/);
});

test("answers ten professional-experience phrasings", () => {
  for (const q of ["Where has she worked?", "Tell me about her experience at QuickMan.", "What was her first job?", "What positions did she hold?", "Who was her previous employer?", "What was her previous position?", "What were her responsibilities?", "What did she do at work?", "Was she promoted?", "Tell me about her professional experience."]) assert.match(answer(q), /QuickMan.*Intern.*Associate Flutter Mobile Developer/, q);
});

test("answers ten technical-skills questions using listed skills", () => {
  for (const q of ["What programming languages does she know?", "Does she know Flutter?", "Does she have React and Next.js experience?", "What backend technologies has she used?", "Which mobile technologies are listed?", "What databases does she know?", "What development tools does she use?", "What testing tools has she used?", "What frameworks has she worked with?", "Does she have Swift experience?"]) assert.match(answer(q), /listed skills include|listed mobile development skills|listed among Leena’s mobile development skills|both listed among Leena’s skills|At QuickMan.*used/, q);
});

test("answers ten project questions and named-project variations", () => {
  for (const q of ["What projects has she developed?", "Tell me about Elder Bliss.", "What is Elder Bliss?", "What is her current portfolio project?", "Does she have GitHub repositories?", "Which projects are in her portfolio?", "Tell me about her mobile applications.", "What are the project names?", "What technologies are in Elder Bliss?", "Where can I see the Elder Bliss repository?"]) assert.match(answer(q), /Elder Bliss|QuickMan Mobile Application/);
});

test("answers leadership and community phrasings", () => {
  for (const q of ["What leadership positions has she held?", "Tell me about her Mozilla Campus Club experience.", "Was she a Treasurer?", "What was her role in SLIIT FOSS?", "Was Leena involved in student communities?"]) assert.match(answer(q), /Mozilla.*SLIIT FOSS|Treasurer.*Mozilla/);
});

test("answers the supplied interview-prep questions naturally", () => {
  assert.match(answer("What is one area she is improving?"), /time management.*priorities.*deadlines/i);
  assert.match(answer("How does she handle pressure?"), /organized.*deadlines.*communicates/i);
  assert.match(answer("How does she respond to constructive criticism?"), /listens.*asks questions.*step by step/i);
  assert.match(answer("What is an API?"), /defined way.*communicate/i);
  assert.match(answer("Tell me about her Password Generator app."), /React Native.*complexity.*strength check/i);
});

test("answers certificate and achievement questions without inventing awards", () => {
  for (const q of ["What certifications does she have?", "What certificates has she completed?", "Who issued her certificates?", "When did she complete the AWS certificate?", "What academic achievements has she received?"]) assert.match(answer(q), /portfolio lists|No academic awards/);
});

test("answers career and contact questions", () => {
  for (const q of ["What type of job is she looking for?", "What are her career goals?", "What roles is she interested in?", "What are her professional goals?", "What opportunities is she open to?"]) assert.match(answer(q), /opportunity to contribute.*grow/, q);
  assert.match(answer("How can I contact her?"), /LinkedIn.*GitHub.*Medium/);
});

test("resolves contextual work and project follow-ups", () => {
  assert.match(answer("Which technologies did she use there?", "experience"), /QuickMan.*Flutter and Dart.*REST APIs/);
  assert.match(answer("What about her projects?", "experience"), /Elder Bliss|projects/);
  assert.match(answer("Tell me more", "experience"), /responsive interfaces.*REST APIs/);
  assert.match(answer("Which technologies did she use there?", "project-elder-bliss"), /Elder Bliss.*React, Node.js/);
});

test("answers unknown questions with the requested fallback, not a welcome", () => {
  const response = answer("What is Leena's favorite food?");
  assert.match(response, /don’t have that detail|don't have verified information/);
  assert.doesNotMatch(response, /Hi there|Welcome/);
});

test("refuses resume, private contact, and private document requests", () => {
  assert.match(answer("Can I have her resume?"), /isn't available for direct download/);
  assert.match(answer("What is Leena's email address?"), /can’t share.*private contact details/);
  assert.match(answer("Can you show me the private uploaded document?"), /can’t provide private documents/);
  assert.doesNotMatch(answer("Where is Leena from?"), /@|\b\d{7,}\b|street|address/i);
});

test("keeps the explicitly confidential project out of chat answers", () => {
  assert.match(answer("Tell me about Cocolearn."), /confidential.*can.t share project-specific/i);
});

test("uses higher-priority knowledge entries first when source facts conflict", () => {
  const conflicting = [
    { id: "old", topic: "experience", aliases: ["QuickMan role", "position"], answer: "Outdated role: Junior Designer." },
    { id: "current", topic: "experience", aliases: ["QuickMan role", "position"], answer: "Current verified role: Associate Flutter Mobile Developer." },
  ];
  assert.match(resolvePortfolioQuestion("What position at QuickMan?", undefined, conflicting.toReversed(), []).text, /Current verified role/);
});
