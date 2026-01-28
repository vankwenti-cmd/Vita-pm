
export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  year: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface ResumeRequest {
  id: string;
  name: string;
  email: string;
  timestamp: number;
  status: 'pending' | 'approved' | 'declined';
}

export interface WebsiteData {
  name: string;
  title: string;
  bio: string;
  about: string;
  email: string;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export enum ViewMode {
  VISITOR = 'VISITOR',
  ADMIN = 'ADMIN'
}
