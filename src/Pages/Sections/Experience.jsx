import { Reveal, SectionHeading } from "@components/ui";
import { contentData } from "@data/Data.json";

const jobs = [contentData.systemsLimited, contentData.upwork, contentData.bitbash];

export default function Experience() {
  return (
    <section id="experience" className="bg-night py-24 text-night-muted md:py-32">
      <div className="wrap">
        <SectionHeading
          dark
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="em text-cobalt-light">worked</span>
            </>
          }
          intro="Three roles since 2023: a first engineering job, a stretch of freelancing, and an internship."
        />

        <ol className="mt-14 border-t border-night-line">
          {jobs.map((job, i) => (
            <Reveal
              as="li"
              key={job.company}
              delay={i * 0.05}
              className="grid gap-y-4 border-b border-night-line py-10 md:grid-cols-12 md:gap-x-8"
            >
              <p className="font-mono text-[13px] text-night-muted md:col-span-3 md:pt-1">{job.period}</p>

              <div className="md:col-span-4">
                <h3 className="text-2xl font-medium tracking-[-0.02em] !text-night-text">{job.company}</h3>
                <p className="mt-1 text-[15px] text-cobalt-light">{job.role}</p>
              </div>

              <div className="text-[16px] leading-relaxed md:col-span-5">
                <p className="text-night-text/85">{job.description}</p>
                {job.achievements && (
                  <ul className="mt-5 space-y-2 text-[15px]">
                    {job.achievements.map((a) => (
                      <li key={a} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-cobalt-light" />
                        {a}
                      </li>
                    ))}
                  </ul>
                )}
                {job.projects && (
                  <p className="mt-5 flex flex-wrap items-center gap-2 text-[15px]">
                    Built:
                    {job.projects.map((p) => (
                      <a
                        key={p}
                        href="#work"
                        className="rounded-full px-3 py-0.5 text-night-text ring-1 ring-inset ring-night-line transition-colors hover:ring-cobalt-light"
                      >
                        {p}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
