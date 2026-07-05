export interface Project {
  id: string;
  name: string;
  role: 'team' | 'solo' | 'full-stack' | 'backend';
  description: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  year: string;
  location?: string;
  courses?: string[];
}

export type TabId = 'hero' | 'about' | 'skills' | 'experience' | 'projects' | 'contact';
