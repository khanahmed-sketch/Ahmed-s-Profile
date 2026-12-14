export type ProjectCategory = 'all' | 'java' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  thumbnail: string;
  githubUrl: string;
  liveDemoUrl: string | null;
  highlights: string[];
  year: string;
}

export interface SkillItem {
  name: string;
  stage: string;
  summary: string;
}

export interface SkillGroup {
  id: 'programming' | 'development' | 'learning';
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  period: string;
  description: string;
  focus: string;
}

export const PROFILE = {
  name: 'Ahmad Ali Khan',
  shortMark: 'AK',
  title: 'Software Engineering Student | Aspiring AI Engineer | Web Developer',
  university: 'University of Central Punjab (UCP), Lahore, Pakistan',
  degree: 'Bachelor of Science in Software Engineering',
  expectedGraduation: '2029',
  status: 'Undergraduate Student',
  email: 'khanahmed76408@gmail.com',
  githubUrl: 'https://github.com/khanahmed-sketch',
  linkedinUrl: 'https://www.linkedin.com/in/ahmad-ali-khan-850897391/',
  heroVisual: '/src/assets/images/hero_ai_neural_visual_1797275439328.jpg',
  aboutVisual: '/src/assets/images/about_developer_workspace_1797275441023.jpg',
  summary:
    'I am a passionate Software Engineering student interested in software development, artificial intelligence, web technologies, and building real-world digital solutions. My goal is to become an AI Engineer and develop innovative technology products.',
  typingRoles: [
    'Software Engineer',
    'Java Developer',
    'Web Developer',
    'Aspiring AI Engineer',
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages I write and build with regularly',
    skills: [
      {
        name: 'Java',
        stage: 'Core Foundation',
        summary: 'Classes, inheritance, polymorphism, collections, and console/academic systems.',
      },
      {
        name: 'JavaScript',
        stage: 'Working Proficiency',
        summary: 'DOM manipulation, event-driven UI logic, form validation, and interactive flows.',
      },
      {
        name: 'HTML',
        stage: 'Proficient',
        summary: 'Semantic HTML5 document architecture, accessible landmarks, and clean forms.',
      },
      {
        name: 'CSS',
        stage: 'Proficient',
        summary: 'Modern CSS3 Grid, Flexbox, responsive media queries, and smooth transitions.',
      },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Engineering practices and web architecture workflows',
    skills: [
      {
        name: 'Frontend Development',
        stage: 'Active Practice',
        summary: 'Structuring modular user interfaces with clean visual hierarchy and usability.',
      },
      {
        name: 'Responsive Web Design',
        stage: 'Active Practice',
        summary: 'Mobile-first layouts engineered to adapt cleanly across desktop, tablet, and phone.',
      },
      {
        name: 'Object-Oriented Programming',
        stage: 'Core Foundation',
        summary: 'Designing maintainable software models through encapsulation and clean abstractions.',
      },
      {
        name: 'Git and GitHub',
        stage: 'Daily Workflow',
        summary: 'Repository management, commit history discipline, branching, and open-source publishing.',
      },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    subtitle: 'Active study tracks toward AI Engineering',
    skills: [
      {
        name: 'Artificial Intelligence',
        stage: 'Exploring Foundations',
        summary: 'Studying intelligent agents, search algorithms, and how AI products solve real problems.',
      },
      {
        name: 'Machine Learning',
        stage: 'Early Track',
        summary: 'Learning data preparation, model intuition, and supervised learning fundamentals.',
      },
      {
        name: 'Python',
        stage: 'Building Fluency',
        summary: 'Practicing Python syntax, problem solving, and foundational scripting for AI workflows.',
      },
      {
        name: 'Advanced JavaScript',
        stage: 'Deepening Skills',
        summary: 'Mastering asynchronous JavaScript, modular patterns, and modern application architecture.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'java',
    categoryLabel: 'Java & OOP',
    shortDescription:
      'Modular academic record system built with Java and Object-Oriented Programming principles to manage student enrollment, grades, and course lookups.',
    fullDescription:
      'Designed as a structured Java application demonstrating core Object-Oriented Programming concepts including encapsulation, inheritance, and modular service classes. Supports adding, searching, updating, and organizing student academic records with clean input validation.',
    technologies: ['Java', 'OOP', 'Data Structures'],
    thumbnail: '/src/assets/images/project_student_system_1797275441686.jpg',
    githubUrl: 'https://github.com/khanahmed-sketch',
    liveDemoUrl: null,
    highlights: [
      'Structured Student, Course, and Registry classes using OOP encapsulation',
      'Menu-driven CRUD workflow for enrollment, GPA tracking, and record search',
      'Input validation and predictable error handling for reliable academic data entry',
    ],
    year: '2025',
  },
  {
    id: 'ecommerce-website',
    title: 'Ecommerce Website',
    category: 'web',
    categoryLabel: 'Web Development',
    shortDescription:
      'Responsive online storefront interface featuring product browsing, category filtering, interactive shopping cart state, and modern dark UI craftsmanship.',
    fullDescription:
      'Built from scratch with semantic HTML, modern CSS layout systems, and vanilla JavaScript. Focuses on smooth product discovery, responsive multi-column grids, interactive cart calculations, and mobile-ready navigation.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: '/src/assets/images/project_ecommerce_web_1797275439214.jpg',
    githubUrl: 'https://github.com/khanahmed-sketch',
    liveDemoUrl: null,
    highlights: [
      'Responsive product showcase grid engineered with CSS Grid and Flexbox',
      'Dynamic cart state with quantity updates and live subtotal calculation',
      'Interactive category filtering and clean mobile-first checkout flow',
    ],
    year: '2025',
  },
  {
    id: 'food-ordering-system',
    title: 'Food Ordering System',
    category: 'java',
    categoryLabel: 'Java & OOP',
    shortDescription:
      'Order management and digital menu dispatch application developed in Java to streamline item selection, order queuing, and itemized billing.',
    fullDescription:
      'An applied Java project modeling real-world restaurant ordering workflows. Implements structured menu catalogs, customizable order items, automated bill computation, and queue-ordered ticket summaries.',
    technologies: ['Java', 'OOP', 'Order Logic'],
    thumbnail: '/src/assets/images/project_food_ordering_1797275440390.jpg',
    githubUrl: 'https://github.com/khanahmed-sketch',
    liveDemoUrl: null,
    highlights: [
      'Object-oriented menu, order line-item, and invoice calculation engine',
      'Automated itemized receipt generation with tax and quantity totals',
      'Clean separation between user prompt handling and order processing logic',
    ],
    year: '2025',
  },
  {
    id: 'personal-developer-portfolio',
    title: 'Personal Developer Portfolio',
    category: 'web',
    categoryLabel: 'Web Development',
    shortDescription:
      'Futuristic personal brand experience combining interactive animations, responsive glassmorphism architecture, and accessible navigation.',
    fullDescription:
      'Crafted to present technical skills, academic progress at UCP Lahore, and featured engineering work in a cohesive dark interface. Engineered with scroll-triggered reveals, interactive tilt physics, keyboard accessibility, and SEO metadata.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: '/src/assets/images/project_developer_portfolio_1797275440970.jpg',
    githubUrl: 'https://github.com/khanahmed-sketch',
    liveDemoUrl: '#home',
    highlights: [
      'Custom dark-mode design system with electric blue and cyan visual hierarchy',
      'Scroll progress tracking, intersection-driven reveals, and typing role showcase',
      'Accessible keyboard navigation, reduced-motion support, and SEO structured data',
    ],
    year: '2026',
  },
];

export const EDUCATION_RECORD = {
  institution: 'University of Central Punjab (UCP), Lahore',
  location: 'Lahore, Pakistan',
  degree: 'Bachelor of Science in Software Engineering',
  expectedGraduation: '2029',
  currentStatus: 'Undergraduate Student',
  focusAreas: [
    'Object-Oriented Software Design',
    'Data Structures & Problem Solving',
    'Web Engineering Fundamentals',
    'Foundations for Artificial Intelligence',
  ],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'started-programming',
    step: '01',
    title: 'Started learning programming',
    period: 'Foundation Phase',
    description:
      'Took my first steps into computer science by learning algorithmic thinking, control flow, loops, and structured problem solving.',
    focus: 'Logic & Problem Solving',
  },
  {
    id: 'java-fundamentals',
    step: '02',
    title: 'Learned Java fundamentals',
    period: 'Core Language Track',
    description:
      'Built strong fluency in Java syntax, data types, methods, and Object-Oriented Programming concepts including classes, objects, and encapsulation.',
    focus: 'Java & OOP',
  },
  {
    id: 'academic-projects',
    step: '03',
    title: 'Developed academic programming projects',
    period: 'Applied Engineering',
    description:
      'Applied classroom theory to complete systems like the Student Management System and Food Ordering System with clean modular code.',
    focus: 'Systems & Architecture',
  },
  {
    id: 'web-development',
    step: '04',
    title: 'Started building web development projects',
    period: 'Frontend Craft',
    description:
      'Expanded into HTML5, CSS3, and JavaScript to design responsive user interfaces, interactive storefronts, and this personal portfolio.',
    focus: 'HTML · CSS · JavaScript',
  },
  {
    id: 'exploring-ai-ml',
    step: '05',
    title: 'Exploring Artificial Intelligence and Machine Learning',
    period: 'Current & Next Frontier',
    description:
      'Actively building Python fluency and studying AI/ML foundations at UCP Lahore toward my long-term goal of becoming an AI Engineer.',
    focus: 'Python · AI · ML',
  },
];
