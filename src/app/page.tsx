import Link from "next/link";
import HeroStrip from "@/components/site/HeroStrip";
import { CountUp, Reveal, RevealImage, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { ArrowUpRight } from "@/components/site/icons";
import { IMG, PARTNERS, PRACTICES, PROJECTS } from "@/lib/site-data";

const STATS = [
  { v: "25,000+", d: "Young people trained across Northern Nigeria and beyond", c: "#0875F5" },
  { v: "12", d: "States reached through hybrid programmes", c: "#0845B5" },
  { v: "500+", d: "Rural clinics connected through our digital health work", c: "#5720D5" },
  { v: "80%", d: "Job placement from our Inclusive STEM Fellowship", c: "#102653" },
];

const SECTORS = ["Enterprise", "Healthcare", "Education", "Agriculture", "Finance", "Government", "Logistics", "Climate innovation", "NGOs & development"];

const FEATURED = [
  { p: PROJECTS[0], tag: { bg: "#EAF2FE", fg: "#0845B5" }, sub: "500+ rural clinics linked to specialists through telemedicine" },
  { p: PROJECTS[2], tag: { bg: "#EFE9FC", fg: "#5720D5" }, partner: "Inclusive STEM Fellowship", sub: "80% placement for women and persons with disabilities" },
  { p: PROJECTS[3], tag: { bg: "#E6F6EE", fg: "#13643E" }, partner: "Farmers co-op", sub: "IoT soil sensors that lifted smallholder yields by 45%" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-10 pt-[72px]">
        <Reveal y={12} className="mb-7 flex flex-wrap justify-between gap-4">
          <span className="eyebrow">AI · Technology · Education · Media</span>
          <span className="text-sm text-ink-muted">Lagos · Kaduna · Kano · Abuja · Ilorin</span>
        </Reveal>
        <SplitHeading text="AI-powered transformation, built for Africa" className="h-hero" />
      </section>

      <section className="wrap pt-4">
        <HeroStrip
          images={[
            { src: IMG.heroHijab, alt: "Woman in a hijab working on a laptop" },
            { src: IMG.heroConsultant, alt: "Consultant presenting data to a client team" },
            { src: IMG.heroLab, alt: "Students in a computer lab" },
            { src: IMG.heroVideo, alt: "Videographer setting up a cinema camera" },
          ]}
        />
      </section>

      {/* Intro */}
      <section className="wrap flex flex-col items-center gap-9 pb-[90px] pt-[110px] text-center">
        <Reveal>
          <p className="serif m-0 max-w-[1080px]" style={{ fontSize: "clamp(32px,4.2vw,60px)", lineHeight: 1.08, letterSpacing: "-.01em" }}>
            We&apos;re an AI-powered digital transformation and managed technology partner{" "}
            <span className="text-[#8A93A8]">helping people, businesses and governments build, secure and scale what comes next.</span>
          </p>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-wrap justify-center gap-3">
          <Link className="btn" href="/services">Explore our services</Link>
          <Link className="btn ghost" href="/about">Our story</Link>
        </Reveal>
      </section>

      {/* Trust bar */}
      <section className="border-y border-line">
        <Stagger className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-7" gap={0.07}>
          <StaggerItem as="span" className="text-[13px] font-medium text-ink-muted">Trusted by programmes with</StaggerItem>
          {PARTNERS.map((p) => (
            <StaggerItem as="span" key={p} className="text-[22px] font-bold text-ink-2 transition-colors duration-300 hover:text-bright">
              {p}
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Practices */}
      <section className="wrap pb-10 pt-[110px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-[720px]">
            <div className="eyebrow mb-4">What we do</div>
            <h2 className="h-section">
              Six practices. <span className="serif italic">One partner</span> for your whole digital journey.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link className="btn ghost" href="/services">All services</Link>
          </Reveal>
        </div>
        <Stagger className="border-t border-navy" gap={0.07}>
          {PRACTICES.map((s) => (
            <StaggerItem key={s.n}>
              <Link
                href={`/services#${s.id}`}
                className="row grid items-center gap-6 border-b border-line-2 px-3 py-[30px] text-navy hover:text-navy md:grid-cols-[80px_minmax(0,1.1fr)_minmax(0,1.4fr)_40px] grid-cols-[40px_minmax(0,1fr)_24px]"
              >
                <span className="text-[15px] font-semibold text-royal">{s.n}</span>
                <span className="row-title font-semibold tracking-[-0.02em]" style={{ fontSize: "clamp(22px,2.4vw,32px)" }}>
                  {s.title}
                </span>
                <span className="hidden text-base leading-normal text-ink-muted md:block">{s.desc}</span>
                <ArrowUpRight className="row-arrow" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Stats */}
      <section className="wrap py-20">
        <Reveal>
          <div className="grid gap-10 rounded-[28px] bg-mist" style={{ padding: "clamp(32px,5vw,72px)", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
            <div className="col-span-full flex flex-wrap items-end justify-between gap-4">
              <h2 className="m-0 font-bold leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(32px,3.6vw,52px)" }}>Impact you can measure.</h2>
              <span className="text-[15px] text-ink-muted">Since 2018</span>
            </div>
            {STATS.map((s, i) => (
              <Reveal key={s.v} delay={i * 0.1} className="pt-5" style={{ borderTop: `2px solid ${s.c}` }}>
                <CountUp value={s.v} className="stat" />
                <p className="mb-0 mt-3 text-base leading-normal text-ink-2">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Selected work */}
      <section className="wrap pb-[100px] pt-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div className="eyebrow mb-4">Selected work</div>
            <h2 className="h-section">
              From challenge <span className="serif italic">to change.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link className="btn ghost" href="/impact">See all projects</Link>
          </Reveal>
        </div>
        <Stagger className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }} gap={0.12}>
          {FEATURED.map(({ p, tag, partner, sub }) => (
            <StaggerItem key={p.title}>
              <Link href="/impact" className="card flex flex-col gap-[18px] text-navy hover:text-navy">
                <div className="overflow-hidden rounded-[22px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.alt} loading="lazy" className="card-img block aspect-[4/5] w-full object-cover" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ background: tag.bg, color: tag.fg }}>{p.cat}</span>
                  <span className="rounded-full bg-[#F1F4FA] px-3 py-1.5 text-xs font-semibold text-ink-2">{partner ?? p.partner}</span>
                </div>
                <h3 className="m-0 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{p.title}</h3>
                <p className="m-0 text-[15px] text-ink-muted">{sub}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Inclusion */}
      <section className="bg-mist">
        <div className="wrap grid items-center gap-14 py-[100px]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <RevealImage src={IMG.inclusion} alt="Young women in hijabs learning together in a Faidhaa classroom" className="rounded-[28px]" imgStyle={{ aspectRatio: "5/4" }} />
          <Stagger className="flex flex-col gap-7" gap={0.1}>
            <StaggerItem className="eyebrow">Inclusion first</StaggerItem>
            <StaggerItem>
              <blockquote className="serif m-0" style={{ fontSize: "clamp(34px,3.6vw,54px)", lineHeight: 1.06 }}>
                “Innovation without inclusion is just progress for the privileged. We are building for everyone.”
              </blockquote>
            </StaggerItem>
            <StaggerItem className="text-base">
              <strong className="font-semibold">Ameerah Muhammad Ashir</strong>
              <br />
              <span className="text-ink-muted">Founder &amp; CEO, Faidhaa Innovation Hub</span>
            </StaggerItem>
            <StaggerItem>
              <p className="m-0 max-w-[520px] text-[17px] leading-relaxed text-ink-2">
                Scholarships, accessible learning and dedicated tracks for women and persons with disabilities are built into everything we run, not added on.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Sectors */}
      <section className="wrap py-[100px]">
        <div className="grid items-start gap-10" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <Reveal>
            <div className="eyebrow mb-4">Sectors we serve</div>
            <h2 className="h-sub">Practical AI for the sectors that move Africa.</h2>
          </Reveal>
          <Stagger className="flex flex-wrap content-start gap-2.5" gap={0.05}>
            {SECTORS.map((s) => (
              <StaggerItem as="span" key={s} className="pill min-h-[52px] px-[22px] text-base">
                {s}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Investor CTA */}
      <section className="wrap pb-[100px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-navy text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.ctaCommunity} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[.28]" />
            <div aria-hidden="true" className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(circle,#5720D5,transparent 70%)" }} />
            <Stagger className="relative flex max-w-[860px] flex-col gap-7" style={{ padding: "clamp(40px,7vw,110px)" }} gap={0.1}>
              <StaggerItem className="eyebrow" style={{ color: "#9CC6FF" }}>Partner · Fund · Invest</StaggerItem>
              <StaggerItem>
                <h2 className="m-0 font-bold" style={{ fontSize: "clamp(40px,5vw,76px)", lineHeight: 0.98, letterSpacing: "-.045em" }}>
                  Help us build Africa&apos;s next AI technology company.
                </h2>
              </StaggerItem>
              <StaggerItem>
                <p className="m-0 max-w-[640px] text-[19px] leading-[1.55] text-[#D4DEF2]">
                  We&apos;re growing our products, academies and managed services across the continent. If you back inclusive, practical technology, let&apos;s talk.
                </p>
              </StaggerItem>
              <StaggerItem className="flex flex-wrap gap-3">
                <Link className="btn light" href="/contact?topic=Partnership">Become a partner</Link>
                <Link className="btn bright" href="/contact?topic=Investment">Request our investor deck</Link>
              </StaggerItem>
            </Stagger>
          </div>
        </Reveal>
      </section>
    </>
  );
}
