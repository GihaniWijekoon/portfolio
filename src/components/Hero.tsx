export default function Hero() {
  return (
    <section className="flex flex-col items-center gap-14 pb-24 pt-6 md:flex-row">
      <div className="flex flex-1 flex-col gap-5">
        <p className="text-sm font-semibold tracking-wide text-clay">
          Software Engineer
        </p>
        <h1 className="font-display text-5xl font-semibold leading-tight text-forest md:text-7xl">
          Hi, I'm Gihani <span className="italic text-clay">Wijekoon</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          I turn real-world problems into working software. After a year
          building finance systems at IFS R&amp;D and winning hackathons with
          ideas like LorrySwap, I'm looking for my first full-time
          engineering role.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href="/Gihani_Wijekoon_CV.pdf"
            download
            className="rounded-full bg-forest px-6 py-3.5 font-semibold text-ivory"
          >
            Download CV
          </a>
          <a
            href="https://github.com/GihaniWijekoon"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-[1.5px] border-forest px-6 py-3 font-semibold text-forest hover:bg-pistachio"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/gihani-wijekoon"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-[1.5px] border-forest px-6 py-3 font-semibold text-forest hover:bg-pistachio"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="relative flex h-[520px] flex-1 items-center justify-center">
        <div className="absolute right-4 top-2 h-72 w-72 rounded-full bg-pistachio" />
        <div className="absolute bottom-0 left-4 h-48 w-48 rounded-full bg-sage" />
        <img
          src="/photo.png"
          alt="Gihani Wijekoon"
          className="relative h-[460px] w-[340px] rounded-t-full rounded-b-3xl object-cover"
        />
      </div>
    </section>
  );
}