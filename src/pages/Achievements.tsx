import AchievementCard from '../components/AchievementCard';
import CallToAction from '../components/CallToAction';
import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <>
      <section className="pb-14 pt-4">
        <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Achievements</p>
        <h1 className="font-display text-5xl font-semibold leading-tight text-slate-blue md:text-7xl">
          Built under pressure.
          <br />
          <span className="italic text-accent">Won.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Three hackathon results in 2024, from a national win to an
          international honorable mention.
        </p>
      </section>

      <section className="flex flex-col gap-6 pb-20">
        {achievements.map((a) => (
          <AchievementCard key={a.title} item={a} />
        ))}
      </section>

      <CallToAction
        title="See what I built next."
        primaryLabel="View projects"
        primaryHref="/projects"
        secondaryLabel="Contact me"
        secondaryHref="/#contact"
      />
    </>
  );
}