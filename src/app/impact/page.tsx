import type { Metadata } from "next";
import Link from "next/link";
import ProjectGrid from "@/components/site/ProjectGrid";
import { CountUp, Reveal, RevealImage, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { IMG } from "@/lib/site-data";

export const metadata: Metadata = { title: "Impact and projects" };

const STATS = [
  { v: "25,000+", d: "Youth trained", c: "#0875F5" },
  { v: "15+", d: "Active projects", c: "#0845B5" },
  { v: "12", d: "States reached", c: "#5720D5" },
  { v: "8", d: "Sectors served", c: "#102653" },
];

const PARTNERS = ["UNICEF", "WHO", "UNIDO", "UNFPA", "NITDA", "Fed. Ministry of Education", "Google", "Microsoft", "International IDEA"];

export default function ImpactPage() {
  return (
    <>
      <section className="wrap pb-14 pt-20">
        <Reveal y={12} className="eyebrow mb-7">Impact &amp; projects</Reveal>
        <SplitHeading text="Technology that changes lives on the ground" className="h-page max-w-[1240px]" />
        <div className="mt-14 grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
          {STATS.map((s, i) => (
            <Reveal key={s.d} delay={0.4 + i * 0.1} className="pt-[18px]" style={{ borderTop: `2px solid ${s.c}` }}>
              <CountUp value={s.v} className="whitespace-nowrap font-bold leading-none tracking-[-0.05em]" style={{ fontSize: "clamp(44px,5vw,72px)" }} />
              <p className="mb-0 mt-2.5 text-[15px] text-ink-2">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pb-[100px] pt-10">
        <ProjectGrid />
      </section>

      <section className="bg-mist">
        <div className="wrap grid items-center gap-14 py-[100px]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <Stagger className="flex flex-col gap-6" gap={0.1}>
            <StaggerItem className="eyebrow">Our partners</StaggerItem>
            <StaggerItem>
              <h2 className="m-0 font-bold leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(34px,4vw,58px)" }}>
                Delivered alongside global and national institutions.
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="m-0 text-lg leading-relaxed text-ink-2">
                We co-design programmes with multilaterals, governments and technology leaders, and report on outcomes through dedicated monitoring and evaluation.
              </p>
            </StaggerItem>
            <StaggerItem>
              <Link className="btn" href="/contact?topic=Partnership">Partner with us</Link>
            </StaggerItem>
          </Stagger>
          <Stagger className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }} gap={0.06}>
            {PARTNERS.map((p) => (
              <StaggerItem
                key={p}
                className="grid min-h-[110px] place-items-center rounded-[18px] bg-white px-3 text-center font-bold text-ink-2 transition-[box-shadow,color] duration-300 hover:text-royal hover:shadow-[0_16px_40px_-18px_rgba(16,38,83,.35)]"
                style={{ fontSize: p.length > 10 ? 18 : 22 }}
              >
                {p}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap py-[100px]">
        <div className="grid items-center gap-14" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <RevealImage src={IMG.impactSpeaker} alt="Facilitator addressing participants at a Faidhaa training session" className="rounded-[28px]" imgStyle={{ aspectRatio: "5/4" }} />
          <Stagger className="flex flex-col gap-6" gap={0.1}>
            <StaggerItem className="eyebrow">Have a project in mind?</StaggerItem>
            <StaggerItem>
              <h2 className="m-0 font-bold leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(34px,4vw,58px)" }}>
                Let&apos;s write your <span className="serif italic">before and after.</span>
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="m-0 text-lg leading-relaxed text-ink-2">
                From concept to implementation and long-term support, we&apos;re ready to help you deliver measurable change.
              </p>
            </StaggerItem>
            <StaggerItem className="flex flex-wrap gap-3">
              <Link className="btn" href="/contact?topic=A%20project">Start a project</Link>
              <Link className="btn ghost" href="/services">Our services</Link>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
