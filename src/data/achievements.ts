export type Achievement = {
  label: string;
  title: string;
  description: string;
  image?: string;
  certificates?: { label: string; src: string }[];
  link?: { text: string; href: string };
};

export const achievements: Achievement[] = [
  {
    label: '2024 · Winner',
    title: 'TADHack Sri Lanka',
    image: '/achievements/tadhack-sl.jpg',
    description:
      'National telecom hackathon organized by hSenid Mobile Solutions.',
    certificates: [
      { label: 'View certificate', src: '/certificates/tadhack-sri-lanka.jpeg' },
    ],
  },
  {
    label: '2024 · International Honorable Mention',
    title: 'TADHack Global',
    image: '/achievements/tadhack-global.png',
    description:
      'Represented Sri Lanka at TADHack Global 2024 with LorrySwap, earning an International Honorable Mention award.',
    link: {
      text: 'Read the announcement →',
      href: 'https://blog.tadhack.com/2024/11/06/tnid-winners',
    },
  },
  {
    label: '2024 · 1st Runner-up and Most Innovative Idea',
    title: 'Hack Ventures 1.0',
    image: '/achievements/hackventure.jpg',
    description: 'Organized by AIESEC in UOK.',
    certificates: [
      { label: '1st runner-up certificate', src: '/certificates/hack-ventures-runner-up.jpeg' },
      { label: 'Most Innovative Idea certificate', src: '/certificates/hack-ventures-innovative-idea.jpeg' },
    ],
  },
];