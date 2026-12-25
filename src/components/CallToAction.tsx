import { Link } from 'react-router-dom';

type Props = {
  title: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

export default function CallToAction({
  title,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: Props) {
  return (
    <section className="mb-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-lavender p-8 md:flex-row md:items-center md:p-12">
      <h2 className="font-display text-3xl font-semibold text-slate-blue md:text-4xl">
        {title}
      </h2>
      <div className="flex gap-3">
        <SmartLink
          href={primaryHref}
          className="rounded-full bg-slate-blue px-6 py-3.5 font-semibold text-off-white"
        >
          {primaryLabel}
        </SmartLink>
        <SmartLink
          href={secondaryHref}
          className="rounded-full border-[1.5px] border-slate-blue px-6 py-3 font-semibold text-slate-blue hover:bg-white/50"
        >
          {secondaryLabel}
        </SmartLink>
      </div>
    </section>
  );
}