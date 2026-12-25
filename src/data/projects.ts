export type Project = {
  title: string;
  problem: string;
  stack: string[];
  impact: string;
  repo?: string;
  demo?: string;
  status: 'live' | 'in-progress';
};

export const projects: Project[] = [
  {
    title: 'LorrySwap',
    problem: 'Connects truck drivers with sellers at economic centers.',
    stack: ['React', 'React Native', 'Flask', 'MSSQL'],
    impact: 'TADHack Global 2024 Honorable Mention.',
    repo: 'https://github.com/GihaniWijekoon/YOUR-REPO-NAME',
    status: 'live',
  },
];