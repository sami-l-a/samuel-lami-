import { Project, Experience, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: 'Samuel Lami',
  title: 'Software Engineer',
  subtitle: 'Full-Stack (MERN) & Python',
  location: 'Arsi, Ethiopia',
  email: 'samuellami696@gmail.com',
  tel: '0937639352',
  github: 'sami-l-a',
  linkedin: 'samuel-lami',
  githubUrl: 'https://github.com/sami-l-a',
  linkedinUrl: 'https://www.linkedin.com/in/samuel-lami',
  bio: 'Computer Science graduate from Arsi University building full-stack web applications and data-driven features, from React frontends to Node.js APIs and Python-based recommendation logic.',
  detailedBio: 'I am a highly motivated Computer Science graduate (Arsi University, expected 2026) with a passion for constructing efficient full-stack web architectures and integration-heavy systems using the MERN stack and Python. I enjoy designing databases, orchestrating robust REST APIs, and writing tailored content-based recommendation logic using libraries like NumPy. My recent software engineering internship at Ethironics Institute of Robotics allowed me to collaborate with multidisciplinary teams, bridging software systems with robotics hardware and industry workflows.',
  cvUrl: '#' // CV download or view
};

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce-recommendation',
    name: 'ecommerce-recommendation-engine',
    role: 'team',
    description: 'E-commerce platform integrated with a tailored content-based product recommendation system. Designed the interactive React storefront, set up the SQL backend with relational queries, and utilized NumPy for vector-based user taste matching.',
    stack: ['React', 'Node.js', 'SQL', 'NumPy', 'Express', 'TailwindCSS'],
    githubUrl: 'https://github.com/sami-l-a/ecommerce-recommendation-engine',
    liveUrl: undefined,
    featured: true
  },
  {
    id: 'volunteer-management',
    name: 'arsi-voluntary-management-system',
    role: 'backend',
    description: 'A comprehensive campus platform for Arsi University to manage student volunteer actions—covering volunteer registration, event broadcast tracking, and secure volunteer hours logging. Architected the complete MongoDB schemas and built the rest API endpoints.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JSON Web Tokens'],
    githubUrl: 'https://github.com/sami-l-a/arsi-voluntary-management-system',
    liveUrl: undefined,
    featured: true
  },
  {
    id: 'technoclub-website',
    name: 'arsi-technoclub-website',
    role: 'full-stack',
    description: 'The official platform built for Arsi University\'s Techno Club, tracking club events, general announcements, and membership onboarding. Engineered end-to-end utilizing the full MERN stack.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS'],
    githubUrl: 'https://github.com/sami-l-a/arsi-technoclub-website',
    liveUrl: undefined,
    featured: true
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'ethironics',
    company: 'Ethironics Institute of Robotics',
    role: 'Software Engineering Intern',
    duration: '2025 · 1–3 months',
    location: 'Addis Ababa, Ethiopia',
    points: [
      'Contributed as a software engineering intern within a robotics-focused engineering team, supporting software development tasks.',
      'Applied full-stack development skills and Python scripts in a professional setting, gaining critical exposure to real-world agile engineering workflows and collaborative codebases.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'languages',
    items: ['JavaScript', 'Python', 'Java', 'C++']
  },
  {
    category: 'frontend',
    items: ['React', 'HTML5', 'CSS3', 'TailwindCSS']
  },
  {
    category: 'backend',
    items: ['Node.js', 'Express']
  },
  {
    category: 'databases',
    items: ['MongoDB', 'SQL', 'PostgreSQL']
  },
  {
    category: 'data_ml',
    items: ['NumPy', 'Pandas']
  },
  {
    category: 'tools',
    items: ['Git', 'GitHub', 'Docker', 'AWS']
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'B.Sc. in Computer Science',
    school: 'Arsi University',
    year: 'Expected 2026',
    location: 'Asella, Ethiopia',
    courses: ['Database Systems', 'Algorithms & Data Structures', 'Software Engineering', 'Artificial Intelligence', 'Web Programming']
  }
];
