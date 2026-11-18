import { Reveal, SectionHeading } from "@components/ui";
import { about, toolbox } from "@data/Data.json";

export default function About() {
  const [lede, ...rest] = about;
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title={
              <>
                A bit about <span className="em">me</span>
              </>
            }
          />
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.45] tracking-[-0.01em] text-ink">{lede}</p>
          </Reveal>
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed">
            {rest.map((para) => (
              <Reveal as="p" key={para.slice(0, 24)}>
                {para}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="lg:col-span-12">
          <div className="grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {toolbox.map(({ group, items }) => (
              <div key={group} className="bg-white p-6">
                <h3 className="eyebrow !text-ink">{group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full bg-canvas px-3 py-1 text-[14px] text-ink-body ring-1 ring-inset ring-line"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
