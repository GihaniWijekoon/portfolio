import type { Achievement } from '../data/achievements';

export default function AchievementCard({ item }: { item: Achievement }) {
  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-slate-blue/10 bg-white p-6 md:flex-row md:items-center md:gap-8 md:p-8">
      <div className="aspect-[3/2] w-full shrink-0 overflow-hidden rounded-2xl bg-lavender/40 md:w-72">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center font-display text-lg text-slate-blue/40">
            {item.title}
          </div>
        )}
      </div>

      <div className="flex-1">
        <p className="mb-2 text-sm font-semibold text-accent">{item.label}</p>
        <h2 className="font-display text-3xl font-semibold text-slate-blue">
          {item.title}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">{item.description}</p>

        {item.link && (
          <a
            href={item.link.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
          >
            {item.link.text}
          </a>
        )}

        {item.certificates && (
          <div className="mt-4 flex flex-wrap gap-3">
            {item.certificates.map((c) => (
              <a
                key={c.src}
                href={c.src}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-[1.5px] border-slate-blue px-4 py-1.5 text-sm font-semibold text-slate-blue hover:bg-lavender/50"
              >
                {c.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}