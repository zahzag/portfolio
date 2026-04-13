export interface Project {
  id: string;
  title: string;
  description: string;
  type: 'research' | 'industry';
  technologies: string[];
  featured: boolean;
  link?: string;
  github?: string;
  paper?: string;
  image?: string;
  year: number;
  outcomes?: string[];
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: number;
  authors: string[];
  abstract?: string;
  link?: string;
  doi?: string;
  type: 'workshop' | 'conference' | 'journal';
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  type: 'research' | 'industry' | 'teaching';
  description: string[];
  technologies?: string[];
  logo?: string;
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startYear: number;
  endYear: number | 'Present';
  description?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: number;
  link?: string;
  category: 'hpc' | 'cloud' | 'ai' | 'data' | 'other';
}

export interface Skill {
  id: string;
  name: string;
  category: 'hpc' | 'programming' | 'parallel' | 'ml' | 'data' | 'tools';
  level: number; // 1–5
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number;
  icon?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface AdminUser {
  email: string;
  password: string;
}
