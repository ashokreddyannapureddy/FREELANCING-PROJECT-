export type SkillGroup = {
  title: string;
  description: string;
  items: Array<{ name: string; weight: number; icon: string }>;
};

export type TimelineItem = {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
};

export type Project = {
  title: string;
  period?: string;
  summary: string;
  technologies: string[];
  features: string[];
  challenge: string;
  category: 'Java' | 'Web' | 'ML';
};

export type PortfolioProfile = {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  instagram: string;
  github?: string;
  resumeUrl: string;
  about: string;
  strengths: string[];
  skills: SkillGroup[];
  projects: Project[];
  experience: TimelineItem[];
  education: TimelineItem[];
  certifications: Array<{ name: string; provider: string; year?: string }>;
  languages: string[];
  cta: {
    primary: string;
    secondary: string;
  };
};

export const profile: PortfolioProfile = {
  name: 'Praveen Kumar Garlapati',
  role: 'Java Full Stack Developer',
  headline: 'Building clean, dependable web applications with Java, Spring Boot, and modern UI engineering.',
  summary:
    'Computer Science graduate with hands-on experience in Java Full Stack Development, database-driven systems, CRUD applications, and real-time project delivery.',
  location: 'Andhra Pradesh, Nellore',
  email: 'garlapatipraveenkumar611@gmail.com',
  phone: '+91 9652692432',
  linkedin: 'https://linkedin.com/in/garlapati-praveenkumar',
  instagram: 'https://www.instagram.com/kumar__1618__?igsh=MWJyYXRncW54NDA4NA==',
  github: '',
  resumeUrl: '/resume.pdf',
  about:
    'I am a Computer Science graduate focused on Java Full Stack Development, with training and internship experience across responsive web interfaces, CRUD workflows, and MySQL-backed applications. I like turning requirements into calm, well-structured software that is easy to use and straightforward to maintain.',
  strengths: [
    'Strong analytical and problem-solving skills',
    'Quick learner with adaptability to new technologies',
    'Effective communication and teamwork',
    'Passion for software development and continuous learning',
  ],
  skills: [
    {
      title: 'Backend & Core Java',
      description: 'The stack that shaped the bulk of the resume experience.',
      items: [
        { name: 'Java', weight: 96, icon: '☕' },
        { name: 'JDBC', weight: 82, icon: '🔌' },
        { name: 'Spring Boot', weight: 78, icon: '🍃' },
      ],
    },
    {
      title: 'Frontend',
      description: 'Responsive interfaces and browser-first delivery.',
      items: [
        { name: 'HTML5', weight: 88, icon: '🧱' },
        { name: 'CSS3', weight: 88, icon: '🎨' },
        { name: 'JavaScript', weight: 84, icon: '⚡' },
      ],
    },
    {
      title: 'Data & SQL',
      description: 'Database-centric application design and CRUD flows.',
      items: [
        { name: 'MySQL', weight: 92, icon: '🗄️' },
        { name: 'SQL', weight: 85, icon: '📊' },
        { name: 'DBMS', weight: 76, icon: '🧠' },
      ],
    },
    {
      title: 'Engineering Practices',
      description: 'The day-to-day tools and concepts used to ship work.',
      items: [
        { name: 'OOP', weight: 90, icon: '🧩' },
        { name: 'VS Code', weight: 83, icon: '🛠️' },
        { name: 'Problem Solving', weight: 94, icon: '🧭' },
      ],
    },
  ],
  projects: [
    {
      title: 'Expense Tracker Application',
      period: 'Resume Project',
      summary:
        'A web-based expense management system for tracking, categorizing, and analyzing daily expenses with secure persistence and dashboard insights.',
      technologies: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'REST APIs'],
      features: [
        'User authentication with secure storage',
        'Expense dashboards and visual summaries',
        'CRUD-driven data management',
        'RESTful API design for efficient updates',
      ],
      challenge:
        'Structured the data flow so expense records stay simple to update while keeping the dashboard responsive and readable.',
      category: 'Java',
    },
    {
      title: 'Stress Monitoring System using HRV and Machine Learning',
      period: 'Resume Project',
      summary:
        'A stress prediction application that uses HRV data and machine learning to provide real-time monitoring through a web interface.',
      technologies: ['Python', 'Django', 'Machine Learning', 'HRV'],
      features: [
        'Multi-class stress prediction model',
        'Real-time monitoring and visualization',
        'Backend prediction service integration',
        'User-friendly dashboard experience',
      ],
      challenge:
        'Balanced model output with an interface that makes the prediction results easy to interpret in practice.',
      category: 'ML',
    },
  ],
  experience: [
    {
      title: 'Java Full Stack Trainee',
      organization: 'TAP Academy, Bangalore',
      period: 'Jul 2025 - Jan 2026',
      highlights: [
        'Completed intensive training in Java Full Stack Development.',
        'Built responsive web applications using Java, Spring Boot, HTML, CSS, and JavaScript.',
        'Developed CRUD-based applications integrated with MySQL databases.',
        'Improved debugging, problem-solving, and code optimization through project development.',
      ],
    },
    {
      title: 'Web Developer Intern',
      organization: 'Brain O Vision, Hyderabad',
      period: 'Jan 2024 - Apr 2024',
      highlights: [
        'Developed web applications implementing CRUD operations and database integration.',
        'Collaborated with team members and gained leadership experience as a project lead.',
        'Participated in the development of real-world applications addressing practical user needs.',
      ],
    },
  ],
  education: [
    {
      title: 'B.Tech in Computer Science',
      organization: 'Annamacharya Institute of Technology & Sciences, Kadapa',
      period: '2021 - 2025',
      highlights: ['CGPA: 7.72'],
    },
    {
      title: 'Intermediate (MPC)',
      organization: 'Sri Krishna Chaitanya Junior College',
      period: '2019 - 2021',
      highlights: ['Percentage: 89.4%'],
    },
  ],
  certifications: [
    { name: 'Java Full Stack Development', provider: 'TAP Academy' },
    { name: 'Web Development', provider: 'Brain O Vision' },
    { name: 'Artificial Intelligence', provider: 'NPTEL' },
  ],
  languages: ['English', 'Telugu'],
  cta: {
    primary: 'Hire Me',
    secondary: 'Download Resume',
  },
};