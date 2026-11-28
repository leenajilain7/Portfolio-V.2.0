export type MediumArticle = {
  title: string;
  description: string;
  publishedAt: string;
  dateLabel: string;
  topic: string;
  url: string;
};

/** Article details verified from the public Medium profile RSS feed. */
export const mediumArticles: MediumArticle[] = [
  {
    title: "Why Communication Skills Matter More Than Ever",
    description:
      "A look at why clear communication matters alongside technical knowledge, and how it helps ideas make an impact.",
    publishedAt: "2026-08-13",
    dateLabel: "13 Aug 2026",
    topic: "Communication",
    url: "https://medium.com/@leenajilain604/why-communication-skills-matter-more-than-ever-e24b879cb388",
  },
  {
    title: "Are We Losing Creativity Because of AI?",
    description:
      "Reflects on how relying on AI for everyday creative tasks may shape our own creativity.",
    publishedAt: "2026-08-08",
    dateLabel: "8 Aug 2026",
    topic: "AI & creativity",
    url: "https://medium.com/@leenajilain604/are-we-losing-creativity-because-of-ai-2667f4099f48",
  },
  {
    title: "Are We Using AI, or Is AI Using Us?",
    description:
      "Explores our growing habit of turning to AI first and what that may mean for independent thinking.",
    publishedAt: "2026-08-07",
    dateLabel: "7 Aug 2026",
    topic: "Artificial intelligence",
    url: "https://medium.com/@leenajilain604/are-we-using-ai-or-is-ai-using-us-f82aa9517a83",
  },
  {
    title: "Getting Started with React Native on macOS: VS Code + Xcode Edition",
    description:
      "An introduction to React Native and a setup guide for developing on macOS with VS Code and Xcode.",
    publishedAt: "2025-07-02",
    dateLabel: "2 Jul 2025",
    topic: "React Native",
    url: "https://medium.com/@leenajilain604/getting-started-with-react-native-on-macos-vs-code-xcode-edition-91ab89aa4859",
  },
  {
    title: "The Roadmap to Becoming a Software Engineer",
    description:
      "A beginner-focused guide to understanding the basics and planning a path into software engineering.",
    publishedAt: "2025-03-12",
    dateLabel: "12 Mar 2025",
    topic: "Software development",
    url: "https://medium.com/@leenajilain604/the-roadmap-to-becoming-a-software-engineer-a-beginners-guide-ebee86bb6d61",
  },
  {
    title: "Object Oriented Concepts",
    description:
      "An introduction to object-oriented programming and how objects, attributes, and behaviors help structure software.",
    publishedAt: "2024-09-24",
    dateLabel: "24 Sep 2024",
    topic: "Programming concepts",
    url: "https://medium.com/@leenajilain604/object-oriented-concept-a-beginners-guide-to-object-oriented-programming-697626c914ee",
  },
];
