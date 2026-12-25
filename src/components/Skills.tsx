import type { IconType } from 'react-icons';
import { FaJava, FaDatabase, FaEye, FaPlug, FaServer } from 'react-icons/fa';
import {
  SiReact, SiSpringboot, SiPostgresql, SiDocker, SiPython, SiTypescript,
  SiTailwindcss, SiNodedotjs, SiFlask, SiMysql, SiMongodb,
  SiScikitlearn, SiPandas, SiGit, SiApachemaven,
} from 'react-icons/si';

type Skill = { name: string; icon: IconType };

const layers: { label: string; items: Skill[] }[] = [
  {
    label: 'languages',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript / TypeScript', icon: SiTypescript },
      { name: 'SQL', icon: FaDatabase },
    ],
  },
  {
    label: 'client',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'React Native', icon: SiReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    label: 'server',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Node.js / Express', icon: SiNodedotjs },
      { name: 'Flask', icon: SiFlask },
      { name: 'REST APIs', icon: FaPlug },
    ],
  },
  {
    label: 'data',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MS SQL', icon: FaServer },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    label: 'tooling + ai',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'Docker', icon: SiDocker },
      { name: 'Maven', icon: SiApachemaven },
      { name: 'scikit-learn', icon: SiScikitlearn },
      { name: 'Pandas', icon: SiPandas },
      { name: 'Computer vision', icon: FaEye },
    ],
  },
];

export default function Skills() {
  return (
    <section className="pb-24">
      <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Skills</p>
      <h2 className="font-display text-4xl font-semibold text-slate-blue">
        What I work with
      </h2>
      <p className="mb-8 mt-3 max-w-xl text-muted">
        The layers I build across, from the language to the database.
      </p>

      <div className="rounded-3xl bg-slate-blue p-8 md:p-10">
        {layers.map((layer, i) => (
          <div key={layer.label} className="flex gap-6 pb-8 last:pb-0">
            <div className="relative flex w-4 justify-center">
              {i < layers.length - 1 && (
                <span className="absolute top-4 h-full w-px bg-muted-blue/50" />
              )}
              <span className="relative mt-1.5 h-3 w-3 rounded-full bg-peach" />
            </div>
            <div className="flex-1 md:flex md:gap-8">
              <p className="mb-3 w-40 shrink-0 font-mono text-sm text-lavender md:mb-0 md:pt-1">
                {layer.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.name}
                      className="flex items-center gap-2 rounded-md border border-muted-blue/60 px-3 py-1.5 text-sm text-off-white hover:bg-white/10"
                    >
                      <Icon className="text-base text-peach" />
                      {item.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}