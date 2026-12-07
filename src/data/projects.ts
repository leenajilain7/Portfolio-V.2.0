export type PortfolioProject = {
  repository?: string;
  name: string;
  group: "featured" | "more" | "empty";
  category: string;
  description: string;
  technologies: string[];
  startedYear: 2024 | 2025 | 2026;
  note?: string;
  screenshot?: string;
  liveUrl?: string;
};

/** Curated from the public repository README files, source trees, and project configuration. */
export const portfolioProjects: PortfolioProject[] = [
  {
    name: "QuickMan Mobile Application",
    group: "featured",
    category: "Industry Project",
    startedYear: 2026,
    description:
      "Developed a Flutter-based business management mobile application for merchants and customers, supporting inventory workflows (Goods Receive, Goods Return, Stock Adjustment, Stock Transfer), payment management, product reviews, and team member management.",
    technologies: ["Flutter", "Dart", "Git", "GitHub", "Jira", "Figma"],
    note: "Industry project · Mobile Developer Intern",
  },
  {
    repository: "adultcare",
    name: "Elder Bliss",
    group: "featured",
    category: "Team full-stack application",
    startedYear: 2025,
    description:
      "A role-based adult care management system for guardians, adults, caregivers, and administrators. Leena’s documented team module covers care reservations and payments.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    repository: "Task-Manager",
    name: "TaskFlow",
    group: "featured",
    category: "Native iOS application",
    startedYear: 2025,
    description:
      "A SwiftUI task manager with task planning, local reminders, statistics, appearance settings, and on-device persistence.",
    technologies: ["Swift", "SwiftUI", "SwiftData", "Swift Charts"],
    screenshot:
      "https://raw.githubusercontent.com/leenajilain7/Task-Manager/main/Screenshots/home-light.png",
  },
  {
    repository: "FinMate",
    name: "FinMate",
    group: "featured",
    category: "Android application",
    startedYear: 2025,
    description:
      "A Kotlin Android personal finance app. Its repository description lists income and expense tracking, budgets, summaries, reminders, and transaction categories; the README itself currently contains only the project title.",
    technologies: ["Kotlin", "Android"],
  },
  {
    repository: "BMI_Calculator",
    name: "BMI Calculator",
    group: "featured",
    category: "Mobile learning project",
    startedYear: 2024,
    description:
      "A Flutter app that calculates BMI from entered height and weight, with gender selection and adjustable age and weight controls. The README describes it as practice in UI development, state management, and basic calculations.",
    technologies: ["Flutter", "Dart"],
  },
  {
    repository: "CampusClub",
    name: "ClubSphere",
    group: "more",
    category: "Forked full-stack project",
    startedYear: 2025,
    description:
      "The README describes a campus communities and events platform with student, organizer, and administrator flows. This selected repository is marked as a fork.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    note: "Fork; shown as a repository reference, not an original-project claim.",
  },
  {
    repository: "OnlineBiddingSite",
    name: "Online Bidding Site",
    group: "more",
    category: "Forked Java web project",
    startedYear: 2024,
    description:
      "The README describes servlet/JSP auction flows for account access, listings, bids, and profile management. The repository is a fork and points to the upstream project by 3hal0n.",
    technologies: ["Java", "Servlets", "JSP"],
    note: "Fork of 3hal0n/OnlineBiddingSite.",
  },
  {
    repository: "Luxury-Car-Rental-App-Design",
    name: "Luxury Car Rental App Design",
    group: "more",
    category: "UI/UX design",
    startedYear: 2025,
    description: "A repository linking to a Figma design for a luxury car rental app.",
    technologies: ["Figma"],
  },
  {
    repository: "Portfolio",
    name: "Portfolio",
    group: "more",
    category: "Web portfolio",
    startedYear: 2025,
    description:
      "A React and TypeScript portfolio project built with Vite and Tailwind CSS; the repository README identifies shadcn/ui among its tools.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://leenajilain.vercel.app",
  },
  {
    repository: "Portfolio-V.2.0",
    name: "Portfolio V.2.0",
    group: "more",
    category: "Current portfolio source",
    startedYear: 2026,
    description: "The Next.js App Router source repository for this portfolio website.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    note: "This is the current portfolio repository.",
  },
  {
    repository: "Password-Generator",
    name: "Password Generator",
    group: "more",
    category: "React Native starter",
    startedYear: 2024,
    description:
      "A React Native Community CLI starter repository. Its README is the default getting-started guide and does not document a password-generation feature.",
    technologies: ["React Native", "TypeScript"],
    note: "Starter template; no undocumented app features are claimed.",
  },
  {
    repository: "RolltheDice",
    name: "Roll the Dice",
    group: "more",
    category: "React Native project",
    startedYear: 2024,
    description:
      "A React Native repository with dice-face image assets. Its README is the default React Native setup guide, so the card makes no further feature claims.",
    technologies: ["React Native", "TypeScript"],
  },
  {
    repository: "Tic-Tac-Toe-App",
    name: "Tic-Tac-Toe App",
    group: "more",
    category: "React Native starter project",
    startedYear: 2024,
    description:
      "A React Native repository whose README remains the default setup guide; it is listed as a starter project rather than a verified finished game.",
    technologies: ["React Native", "TypeScript"],
  },
  {
    repository: "Hackerrank-C-Solutions",
    name: "HackerRank C Solutions",
    group: "more",
    category: "Coding practice · fork",
    startedYear: 2024,
    description:
      "A forked collection of C solutions for HackerRank practice problems.",
    technologies: ["C", "C++"],
  },
  {
    repository: "Hacktoberfest-2021",
    name: "Hacktoberfest 2021",
    group: "more",
    category: "Open-source contribution · fork",
    startedYear: 2025,
    description:
      "A fork of a community Hacktoberfest repository inviting contributions of basic programs across several languages.",
    technologies: ["Open source", "Multiple languages"],
  },
  {
    repository: "Hacktoberfest-2022",
    name: "Hacktoberfest 2022",
    group: "more",
    category: "Open-source contribution · fork",
    startedYear: 2025,
    description:
      "A small forked repository. Its README contains only the heading “Hacktoberfest-2021,” so no additional project details are claimed.",
    technologies: ["Python"],
  },
  {
    repository: "Matrix_Manipulation",
    name: "Matrix Manipulation",
    group: "more",
    category: "Programming exercises · fork",
    startedYear: 2024,
    description:
      "A forked collection of matrix manipulation examples; its README names C, C++, Java, and Python.",
    technologies: ["C", "C++", "Java", "Python"],
  },
  {
    repository: "open-source-contribution",
    name: "Open Source Contribution",
    group: "more",
    category: "Contribution collection · fork",
    startedYear: 2025,
    description:
      "A fork of a Hacktoberfest contribution repository containing programming examples and algorithms, including C and C++ directories.",
    technologies: ["C", "C++"],
  },
];
