export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  grade: string;
  location: string;
  achievements: string[];
}

export interface SkillItem {
  name: string;
  category: "Technical" | "Languages & Tools" | "Soft Skills";
  level: number; // 0 to 100 percentage
}

export interface WorkItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface RefereeItem {
  id: string;
  name: string;
  title: string;
  organization: string;
  email: string;
  phone: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Academic" | "Personal" | "Research";
  description: string;
  tech: string[];
  outcomes: string[];
  githubUrl?: string;
  demoUrl?: string;
  abstract?: string; // Standard for research/innovation
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
