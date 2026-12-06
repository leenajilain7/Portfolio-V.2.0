const stopWords = new Set("a an and are as at be been can did do does for from had has have her hers him his how i in is it its leena me my of on or she that the their them there these they this to was we what when where which who why will with would you your tell about".split(" "));

const synonymGroups = [
  ["hometown", "origin", "originally", "born", "raised", "from", "location", "badulla"],
  ["education", "academic", "university", "degree", "undergraduate", "undergrad", "study", "studying", "sliit"],
  ["experience", "employment", "work", "worked", "job", "company", "career", "quickman", "intern", "position"],
  ["skills", "skill", "technology", "technologies", "tech", "stack", "language", "framework", "programming", "flutter", "swift", "dart"],
  ["project", "projects", "built", "build", "developed", "develop", "application", "app"],
  ["leadership", "leader", "community", "extracurricular", "mozilla", "treasurer", "foss", "ieee"],
  ["certificate", "certificates", "certification", "certifications", "credential", "course", "achievement", "aws", "azure"],
  ["strength", "strengths", "personality", "describe", "responsible", "adaptable", "hardworking"],
  ["goal", "goals", "aspiration", "career", "future", "hire", "looking"],
  ["writing", "article", "articles", "blog", "medium"],
  ["contact", "reach", "connect", "linkedin", "github", "email"],
];

const normalize = (text) => text.toLowerCase().replace(/[’']/g, " ").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();

function expandSynonyms(token) {
  const singular = token.endsWith("ies") ? `${token.slice(0, -3)}y` : token.endsWith("s") && !token.endsWith("ss") ? token.slice(0, -1) : token;
  return synonymGroups.find((synonyms) => synonyms.includes(token) || synonyms.includes(singular)) ?? [token, singular];
}

function singularize(token) {
  if (token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function scoreEntry(query, queryTokens, entry) {
  const aliases = entry.aliases.map(normalize).filter(Boolean);
  let score = 0;
  for (const alias of aliases) {
    if (query === alias) score = Math.max(score, 14 + alias.split(" ").length);
    else if (query.includes(alias) && alias.length > 3) score = Math.max(score, 9 + alias.split(" ").length);
  }
  const aliasTokens = new Set(aliases.flatMap((alias) => alias.split(" ").filter((token) => token.length > 2).flatMap((token) => [token, singularize(token)])));
  for (const token of queryTokens) {
    if (expandSynonyms(token).some((synonym) => aliasTokens.has(synonym))) score += token.length > 5 ? 2.1 : 1.35;
  }
  return score;
}

/** A small retrieval function isolated from Next.js so it can be tested with node:test. */
export function resolvePortfolioQuestion(question, previousEntryId, knowledge, listedSkills) {
  const normalized = normalize(question);
  if (!normalized) return { text: "What would you like to know about Leena?" };
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(normalized)) return { text: "Hi there! What would you like to know about Leena?" };
  if (/^(thanks|thank you|thx)$/.test(normalized)) return { text: "You’re welcome! Let me know if there’s anything else you’d like to know." };
  if (/^(who are you|what are you|are you (a )?(bot|chatbot|human))$/.test(normalized)) return { text: "I’m Leena’s portfolio assistant. I can help with information about her background, education, experience, skills, projects, and community work." };

  if (/\b(resume|résumé|curriculum vitae|cv|download.*(pdf|file)|send.*(pdf|file))\b/.test(normalized)) {
    return { text: "Thanks for your interest in Leena! Her resume isn't available for direct download through this chatbot. However, I can tell you about her professional experience, technical skills, and projects. You can also contact her through the portfolio contact section." };
  }
  if (/\b(personal|private|home)\b.*\b(email|phone|telephone|mobile number|address|contact details)\b|\b(email address|phone number|telephone number|home address|private email|private phone)\b|\b(her|leena s)\b.*\b(email|phone|telephone|address)\b/.test(normalized)) {
    return { text: "I can’t share Leena’s private contact details. You can reach her through the public professional profiles or the Contact section on this portfolio." };
  }
  if (/\b(uploaded|private|confidential)\b.*\b(document|file|resume|résumé|pdf)\b|\b(show|open|give|send|download|retrieve)\b.*\b(resume|résumé|cv|private document|uploaded file)\b/.test(normalized)) {
    return { text: "I can’t provide private documents or files through this chatbot. I can answer questions using the verified information shown in Leena’s portfolio." };
  }
  if (/\bcocolearn\b/.test(normalized)) {
    return { text: "Leena’s interview notes mark Cocolearn details as confidential, so I can’t share project-specific information about it here. I can tell you about the public projects listed in her portfolio." };
  }

  const isFollowUp = /\b(there|that|those|them|it|more|also|what about)\b/.test(normalized);
  const previousEntry = previousEntryId ? knowledge.find((entry) => entry.id === previousEntryId) : undefined;
  const followUpContext = previousEntry?.context?.length ? previousEntry.context.join(" ") : previousEntry?.aliases.slice(0, 3).join(" ");
  const expandedQuery = isFollowUp && followUpContext ? `${normalized} ${followUpContext}` : normalized;

  if (isFollowUp && previousEntry) {
    if (/\b(project|projects)\b/.test(normalized)) {
      const projects = knowledge.find((entry) => entry.id === "projects-summary");
      if (projects) return { text: projects.answer, topic: projects.topic, entryId: projects.id };
    }
    if (previousEntry.topic === "experience" && /technology|technologies|tools|stack|framework|language|use/.test(normalized)) {
      const tools = knowledge.find((entry) => entry.id === "quickman-technology");
      if (tools) return { text: tools.answer, topic: tools.topic, entryId: tools.id };
    }
    if (previousEntry.id.startsWith("project-") && /technology|technologies|tools|stack|framework|language/.test(normalized)) return { text: previousEntry.answer, topic: previousEntry.topic, entryId: previousEntry.id };
    if (previousEntry.topic === "experience" && /responsibilit|role|duty|duties|what did/.test(normalized) && previousEntry.detail) return { text: previousEntry.detail, topic: previousEntry.topic, entryId: previousEntry.id };
    if (previousEntry.topic === "leadership" && /\b(when|date|period|how long)\b/.test(normalized)) {
      const roleEntries = knowledge.filter((entry) => entry.id.startsWith("leadership-role-"));
      const roleMention = normalized.split(" ").some((token) => previousEntry.aliases.some((alias) => normalize(alias).includes(token)));
      if (roleMention && roleEntries.length) return { text: roleEntries.map((entry) => entry.answer).join(" "), topic: "leadership", entryId: roleEntries[0].id };
    }
    if (/\b(more|detail|explain|elaborate|tell me more|what about)\b/.test(normalized) && previousEntry.detail) return { text: previousEntry.detail, topic: previousEntry.topic, entryId: previousEntry.id };
  }

  if (/\b(know|experience|familiar with|worked with|used)\b/.test(normalized)) {
    const paddedQuestion = ` ${normalized} `;
    const queriedSkills = listedSkills.filter((skill) => paddedQuestion.includes(` ${normalize(skill)} `));
    const queriedSkill = queriedSkills[0];
    if (queriedSkill) {
      if (queriedSkills.length > 1) {
        return { text: `${queriedSkills.join(" and ")} are both listed among Leena’s skills. The portfolio shows examples of her work with these technologies in its Skills and Projects sections.`, topic: "skills", entryId: "skills" };
      }
      const lower = queriedSkill.toLowerCase();
      const answer = lower === "swift" || lower === "swiftui"
        ? `${queriedSkill} is listed among Leena’s mobile development skills. She is currently expanding her native iOS knowledge with Swift and SwiftUI.`
        : lower === "flutter" || lower === "dart"
          ? `${queriedSkill} is one of Leena’s listed mobile development skills. She used ${lower === "dart" ? "Dart with Flutter" : "Flutter and Dart"} in her work at QuickMan.`
          : `${queriedSkill} is included in Leena’s listed skills. The Skills and Projects sections show where the technology appears in her work.`;
      return { text: answer, topic: "skills", entryId: "skills" };
    }
  }

  const queryTokens = [...new Set(expandedQuery.split(" ").filter((token) => token.length > 2 && !stopWords.has(token)))];
  const ranked = knowledge.map((entry) => ({ entry, score: scoreEntry(expandedQuery, queryTokens, entry) })).filter(({ score }) => score >= 2.1).sort((a, b) => b.score - a.score);
  const winner = ranked[0]?.entry;
  if (!winner) return { text: "I don’t have that detail in Leena’s portfolio information. You can ask me about her background, hometown, education, experience, skills, projects, leadership, certificates, or professional links." };

  const asksForDetail = /\b(more|detail|explain|elaborate|tell me more)\b/.test(normalized);
  const combineTopics = /\b(and|also|both)\b/.test(normalized) && ranked[1] && ranked[1].score >= ranked[0].score * 0.72 && ranked[1].entry.topic !== winner.topic;
  const text = combineTopics ? `${winner.answer} ${ranked[1].entry.answer}` : asksForDetail && winner.detail ? winner.detail : winner.answer;
  return { text, topic: winner.topic, entryId: winner.id };
}
