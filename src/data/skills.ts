export type SkillItem = {
  name: string;
  mark: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "mobile-development",
    title: "Mobile Development",
    description: "My primary area of interest and experience.",
    skills: [
      { name: "Flutter", mark: "F" },
      { name: "Dart", mark: "D" },
      { name: "Swift", mark: "SW" },
      { name: "SwiftUI", mark: "UI" },
      { name: "React Native", mark: "RN" },
      { name: "Kotlin", mark: "K" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Interfaces and web applications.",
    skills: [
      { name: "HTML", mark: "5" },
      { name: "CSS", mark: "#" },
      { name: "JavaScript", mark: "JS" },
      { name: "React", mark: "R" },
      { name: "Next.js", mark: "N" },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    description: "Server-side application development.",
    skills: [
      { name: "Node.js", mark: "N" },
      { name: "Express.js", mark: "Ex" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational and document databases.",
    skills: [
      { name: "MySQL", mark: "SQL" },
      { name: "MongoDB", mark: "M" },
    ],
  },
  {
    id: "programming-languages",
    title: "Programming Languages",
    description: "Languages used across different projects.",
    skills: [
      { name: "Java", mark: "J" },
      { name: "Python", mark: "Py" },
      { name: "C", mark: "C" },
      { name: "C++", mark: "C++" },
    ],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    description: "Tools for building and collaborating.",
    skills: [
      { name: "Git", mark: "G" },
      { name: "GitHub", mark: "GH" },
      { name: "Postman", mark: "P" },
      { name: "Jira", mark: "J" },
      { name: "Figma", mark: "Fi" },
      { name: "Xcode", mark: "X" },
      { name: "Android Studio", mark: "AS" },
    ],
  },
];
