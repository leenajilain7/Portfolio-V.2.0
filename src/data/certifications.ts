export type Certification = {
  name: string;
  issuer?: string;
  date?: string;
  description?: string;
  proof?: string;
  thumbnail?: string;
};

export type Achievement = {
  title: string;
  organization: string;
  year: string;
};

export const achievements: Achievement[] = [];

export const certifications: Certification[] = [
  { name: "AWS SimuLearn: Computing Solutions", issuer: "AWS Training & Certification", date: "2 August 2026", proof: "/documents/certificates/aws-simul-learn-computing-solutions.pdf", thumbnail: "/images/certificates/aws-simul-learn-computing-solutions.jpg" },
  { name: "AWS SimuLearn: File Systems in the Cloud", issuer: "AWS Training & Certification", date: "9 August 2026", proof: "/documents/certificates/aws-simul-learn-file-systems.pdf", thumbnail: "/images/certificates/aws-simul-learn-file-systems.jpg" },
  { name: "AWS SimuLearn: Core Security Concepts", issuer: "AWS Training & Certification", date: "6 September 2026", proof: "/documents/certificates/aws-simul-learn-core-security.pdf", thumbnail: "/images/certificates/aws-simul-learn-core-security.jpg" },
  { name: "AWS SimuLearn: Highly Available Web Applications", issuer: "AWS Training & Certification", date: "23 August 2026", proof: "/documents/certificates/aws-simul-learn-high-availability.pdf", thumbnail: "/images/certificates/aws-simul-learn-high-availability.jpg" },
  { name: "AWS SimuLearn: Networking Concepts", issuer: "AWS Training & Certification", date: "15 August 2026", proof: "/documents/certificates/aws-simul-learn-networking.pdf", thumbnail: "/images/certificates/aws-simul-learn-networking.jpg" },
  { name: "AWS SimuLearn: Auto-Healing and Scaling Applications", issuer: "AWS Training & Certification", date: "23 August 2026", proof: "/documents/certificates/aws-simul-learn-auto-healing-scaling.pdf", thumbnail: "/images/certificates/aws-simul-learn-auto-healing-scaling.jpg" },
  { name: "AWS SimuLearn: Cloud First Steps", issuer: "AWS Training & Certification", date: "20 September 2026", proof: "/documents/certificates/aws-simul-learn-cloud-first-steps.pdf", thumbnail: "/images/certificates/aws-simul-learn-cloud-first-steps.jpg" },
  { name: "AWS SimuLearn: Cloud Computing Essentials", issuer: "AWS Training & Certification", date: "20 September 2026", proof: "/documents/certificates/aws-simul-learn-cloud-computing-essentials.pdf", thumbnail: "/images/certificates/aws-simul-learn-cloud-computing-essentials.jpg" },
  { name: "AWS Academy Graduate – Cloud Foundations", issuer: "AWS Academy", date: "22 September 2026", proof: "/documents/certificates/aws-academy-cloud-foundations.pdf", thumbnail: "/images/certificates/aws-academy-cloud-foundations.jpg" },
  { name: "Introduction to Azure Virtual Machines", issuer: "Microsoft Learn", date: "8 August 2026", proof: "/documents/certificates/microsoft-azure-virtual-machines.pdf", thumbnail: "/images/certificates/microsoft-azure-virtual-machines.jpg" },
  { name: "What Is Generative AI?", issuer: "LinkedIn Learning", date: "5 January 2026", proof: "/documents/certificates/linkedin-learning-generative-ai.pdf", thumbnail: "/images/certificates/linkedin-learning-generative-ai.jpg" },
  { name: "Introduction to Jira", issuer: "Simplilearn", date: "January 2026", thumbnail: "/images/certificates/simplilearn-jira.jpg" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "November 2025", thumbnail: "/images/certificates/cisco-cybersecurity.jpg" },
  { name: "Introduction to SQL", issuer: "SoloLearn", date: "July 2024", thumbnail: "/images/certificates/sololearn-sql.jpg" },
  { name: "Introduction to CSS", issuer: "SoloLearn", date: "July 2024", thumbnail: "/images/certificates/sololearn-css.jpg" },
  { name: "Introduction to C", issuer: "SoloLearn", date: "July 2024", thumbnail: "/images/certificates/sololearn-c.jpg" },
  { name: "Introduction to HTML", issuer: "SoloLearn", date: "July 2024", thumbnail: "/images/certificates/sololearn-html.jpg" },
  { name: "Introduction to Programming Using Java", issuer: "SoloLearn", date: "September 2024", thumbnail: "/images/certificates/sololearn-java.jpg" },
  { name: "Microsoft Professional Program in Artificial Intelligence", issuer: "LinkedIn", date: "June 2025", thumbnail: "/images/certificates/linkedin-learning-ai.jpg" },
  { name: "Introduction to Large Language Models", issuer: "LinkedIn", date: "June 2025", thumbnail: "/images/certificates/linkedin-learning-llm.jpg" },
  { name: "Python for Beginners", issuer: "University of Moratuwa", thumbnail: "/images/certificates/uom-python-for-beginners.jpg" },
];
