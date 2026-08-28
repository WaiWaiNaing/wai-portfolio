import type { LucideIcon } from "lucide-react";

export interface PersonalInfo {
  name: string;
  initials: string;
  title: string;
  location: string;
  summary: string;
  resumeUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneHref: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  location: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location?: string;
  period: string;
  highlights: string[];
}

export type SkillTint = "tint-1" | "tint-2" | "tint-3" | "tint-4" | "tint-5" | "tint-6";

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  tint: SkillTint;
  skills: string[];
}

export interface TestimonialInfo {
  quote: string;
  author: string;
}

export interface NavLink {
  label: string;
  href: string;
}
