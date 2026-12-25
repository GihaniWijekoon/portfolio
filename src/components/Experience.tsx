type Entry = {
  title: string;
  place: string;
  period: string;
  points?: string[];
};

const career: Entry[] = [
  {
    title: 'Software Engineer Intern',
    place: 'IFS R&D International, Finance & Localization',
    period: 'Jun 2025 – Jun 2026',
    points: [
      "Migrated legacy finance reports to IFS Cloud's modern reporting framework.",
      'Investigated and fixed defects in finance modules.',
      'Built automated REST API tests for finance workflows.',
    ],
  },
];

const academics: Entry[] = [
  {
    title: 'B.Sc. (Hons) in Information Technology',
    place: 'University of Moratuwa',
    period: '2022 – 2026',
    points: [
      'Final GPA: add yours here',
      'Final-year research: AI decision support system for cinnamon agriculture.',
    ],
  },
  {
    title: 'GCE Advanced Level, Physical Science',
    place: 'R/Sumana Balika Vidyalaya',
    period: '2012 – 2020',
  },
];

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="rounded-3xl border border-slate-blue/10 bg-white p-7 md:p-8">
      <p className="mb-6 font-mono text-xs uppercase tracking-widest text-accent">
        {title}
      </p>
      <div className="space-y-8">
        {entries.map((e, i) => (
          <div key={e.title} className="flex gap-5">
            <div className="relative flex w-4 justify-center">
              {i < entries.length - 1 && (
                <span className="absolute top-4 h-[calc(100%+2rem)] w-px bg-muted-blue/40" />
              )}
              <span className="relative mt-1.5 h-3 w-3 rounded-full bg-peach ring-4 ring-peach/30" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-slate-blue">
                {e.title}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {e.place} · {e.period}
              </p>
              {e.points && (
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-blue" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="pb-24">
      <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Experience</p>
      <h2 className="mb-8 font-display text-4xl font-semibold text-slate-blue">
        Career and academics
      </h2>
      <div className="grid gap-5 md:grid-cols-2">
        <Timeline title="career" entries={career} />
        <Timeline title="academics" entries={academics} />
      </div>
    </section>
  );
}