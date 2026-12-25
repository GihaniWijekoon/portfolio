import type { Project } from '../data/projects';

const tones = {
  progress: 'bg-peach/50 text-slate-blue',
  research: 'bg-lavender text-slate-blue',
  award: 'bg-sage text-slate-blue',
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-3xl border border-slate-blue/10 bg-white p-6">
      <div className="mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-lavender/40">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center font-display text-lg text-slate-blue/40">
            {project.title}
          </div>
        )}
      </div>

      {project.status && (
        <span
          className={`mb-3 self-start rounded-full px-3 py-1 text-xs font-semibold ${tones[project.status.tone]}`}
        >
          {project.status.label}
        </span>
      )}

      <h3 className="font-display text-xl font-semibold text-slate-blue">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-md bg-off-white px-2.5 py-1 font-mono text-xs text-accent"
          >
            {t}
          </span>
        ))}
      </div>

      {(project.repo || project.demo) && (
        <div className="mt-auto flex gap-5 pt-5 text-sm font-medium">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              GitHub →
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              Live demo →
            </a>
          )}
        </div>
      )}
    </article>
  );
}