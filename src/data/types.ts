export interface Skill {
  name: string;
  position: [number, number, number]; // For 3D positioning
  icon?: string; // Optional: for the Classic View
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[]; // An array of skill names
  github: string;
  liveDemo?: string;
  image: string; // Path to the image in /public/assets/projects/
  isMajor?: boolean; // Indicates if this is a major project
  award?: string; // Award or achievement for major projects
  githubStats?: {
    stars: number;
    forks: number;
  };
  projectReport?: string; // Path to project report PDF
  presentation?: string; // Path to presentation PDF
}

export interface Experience {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  hackerrank: string;
  leetcode?: string;
  location: string;
}
