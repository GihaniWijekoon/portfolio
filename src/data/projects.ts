export type Project = {
  title: string;
  description: string;
  tags: string[];
  status?: { label: string; tone: 'progress' | 'research' | 'award' };
  image?: string;
  repo?: string;
  demo?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: 'Invoice & Payment Reconciliation',
    description:
      'Matches bank statement payments to open invoices using configurable rules. Anything unmatched goes to an exceptions queue, and every action is audit-logged.',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'React'],
    status: { label: 'In progress', tone: 'progress' },
    featured: true,
  },
  {
    title: 'AI Exception Assistant',
    description:
      'Explains why a payment was flagged and answers policy questions with cited sources, using retrieval-augmented generation.',
    tags: ['Python', 'FastAPI', 'pgvector', 'LLM API'],
    status: { label: 'In progress', tone: 'progress' },
    featured: true,
  },
  {
    title: 'Cinnamon Decision Support',
    description:
      'Multi-modal AI system for Sri Lankan cinnamon farmers: leaf and bark disease detection, severity estimation, climate risk and market price prediction.',
    tags: ['Python', 'Computer vision', 'Predictive analytics'],
    status: { label: 'Final-year research', tone: 'research' },
    repo: 'https://github.com/GihaniWijekoon',
    featured: true,
  },
  {
    title: 'LorrySwap',
    description:
      'Logistics platform connecting truck drivers with sellers at economic centers. TADHack Global 2024 Honorable Mention and Most Innovative Idea.',
    tags: ['React', 'React Native', 'Flask', 'MSSQL'],
    status: { label: 'Hackathon award', tone: 'award' },
    repo: 'https://github.com/GihaniWijekoon',
    featured: true,
  },
  {
    title: 'EliteGear',
    description: 'E-commerce platform for sports equipment with a secure payment gateway.',
    tags: ['Spring Boot', 'MySQL', 'Docker'],
    repo: 'https://github.com/GihaniWijekoon',
    featured: false,
  },
  {
    title: 'Churn Prediction',
    description: 'Explainable telecom churn model with a real-time Gradio dashboard.',
    tags: ['Python', 'scikit-learn', 'InterpretML'],
    repo: 'https://github.com/GihaniWijekoon',
    featured: false,
  },
  {
    title: 'Task Manager',
    description: 'Full-stack app with authentication, task CRUD and dashboard analytics.',
    tags: ['React', '.NET', 'SQLite'],
    repo: 'https://github.com/GihaniWijekoon',
    featured: false,
  },
  {
    title: 'RFID Attendance',
    description: 'IoT attendance and access control for the Faculty of IT at Moratuwa.',
    tags: ['RFID', 'Express.js', 'MySQL'],
    repo: 'https://github.com/GihaniWijekoon',
    featured: false,
  },
];