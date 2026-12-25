import ProjectCard from '../components/ProjectCard';
import CallToAction from '../components/CallToAction';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <>
      <section className="pb-14 pt-4">
        <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Projects</p>
        <h1 className="font-display text-5xl font-semibold leading-tight text-slate-blue md:text-7xl">
          Things I've built
          <br />
          <span className="italic text-accent">and am building.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Real problems first: finance, logistics and agriculture. Each project
          links to its code, and live demos are added as they ship.
        </p>
      </section>

      <section className="grid gap-6 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </section>

      <CallToAction
        title="Like what you see?"
        primaryLabel="Contact me"
        primaryHref="/#contact"
        secondaryLabel="GitHub"
        secondaryHref="https://github.com/GihaniWijekoon"
      />
    </>
  );
}