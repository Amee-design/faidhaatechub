import type { Metadata } from "next";
import Link from "next/link";
import { DrawLine, Reveal, RevealImage, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { IMG } from "@/lib/site-data";

export const metadata: Metadata = { title: "About" };

const STRATEGIC_FOCUS = [
  {
    n: "01",
    title: "Digital Education",
    desc: "Making quality technology and professional skills training accessible to all.",
    bg: "#0875F5",
  },
  {
    n: "02",
    title: "Innovation & Technology",
    desc: "Developing practical, scalable digital solutions for real-world challenges.",
    bg: "#0845B5",
  },
  {
    n: "03",
    title: "Enterprise Development",
    desc: "Equipping individuals and businesses to innovate, launch and grow.",
    bg: "#5720D5",
  },
  {
    n: "04",
    title: "Inclusive Opportunities",
    desc: "Expanding access for youth, women, girls and persons with disabilities.",
    bg: "#0845B5",
  },
  {
    n: "05",
    title: "Sustainable Impact",
    desc: "Using technology to advance economic opportunities and sustainable development.",
    bg: "#102653",
  },
];

const PRINCIPLES = [
  {
    bg: "#0875F5",
    title: "Inclusion first",
    desc: "Women, persons with disabilities and underserved youth are designed in from day one.",
    icon: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c0-2.5 1.5-4.5 3.5-4.5S21 17.5 21 20" /></>,
  },
  {
    bg: "#0845B5",
    title: "Practical AI",
    desc: "Systems customised to each client that cut costs and save time, not one-size-fits-all tools.",
    icon: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  },
  {
    bg: "#5720D5",
    title: "Local relevance, global standards",
    desc: "Affordable, scalable solutions grounded in the realities of emerging economies.",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></>,
  },
  {
    bg: "#102653",
    title: "Capacity that lasts",
    desc: "We train the people who run the systems, so change sticks long after we hand over.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  },
];

const TEAM = [
  { name: "Ameerah Muhammad Ashir", role: "Founder & CEO", img: "/leaders/ameerah.jpeg" },
  { name: "Daniel Ayeni", role: "Tech Lead / CTO", img: "/leaders/daniel-ayeni.jpg" },
  { name: "Fawaz Muhammad", role: "Monitoring & Evaluation Officer", img: "/leaders/fawaz.jpeg" },
  { name: "Muhammed Ahmed", role: "Programme & Industrial Engagement Officer", img: "/leaders/ahmed.jpeg" },
];

const JOURNEY = [
  { y: "2018", t: "Inception", d: "Founded to bridge the digital divide in Kaduna, Lagos, Kano, Abuja and Ilorin.", c: "#0875F5" },
  { y: "2020", t: "First cohort", d: "500 students graduate in digital literacy and coding.", c: "#0875F5" },
  { y: "2022", t: "Global partners", d: "Programmes with UNIDO, UNFPA, WHO, NITDA and International IDEA.", c: "#0845B5" },
  { y: "2023", t: "Creative Studio", d: "Launched to produce indigenous 2D and 3D content.", c: "#0845B5" },
  { y: "2024", t: "25,000+ reached", d: "Youth trained across 12 states through hybrid programmes.", c: "#5720D5" },
  { y: "2026", t: "AI-powered partner", d: "Digital transformation, managed IT and AI products for clients across Africa.", c: "#FFFFFF" },
];

const SDGS = [
  ["4", "Quality education"],
  ["5", "Gender equality"],
  ["8", "Decent work"],
  ["9", "Industry & innovation"],
  ["10", "Reduced inequalities"],
  ["13", "Climate action"],
  ["17", "Partnerships"],
];

export default function AboutPage() {
  return (
    <>
      <section className="wrap pb-14 pt-20">
        <Reveal y={12} className="eyebrow mb-7">About Faidhaa</Reveal>
        <SplitHeading text="We exist to close Africa's digital gaps" className="h-page max-w-[1200px]" />
        <div className="mt-12 grid items-end gap-10" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <Reveal delay={0.5}>
            <p className="serif lede">Since 2018 we&apos;ve grown from a community tech hub into an AI-powered digital transformation and managed technology partner.</p>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="m-0 text-lg leading-relaxed text-ink-2">
              Faidhaa Innovation Hub is an African technology, digital transformation and enterprise development hub connecting learning, innovation and technology solutions to opportunities that create lasting impact.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap">
        <div className="grid gap-2 overflow-hidden rounded-[28px]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
          {[
            { src: IMG.aboutTeam, alt: "Women learning together in a Faidhaa classroom" },
            { src: IMG.aboutSchool, alt: "Nigerian secondary school students at a Faidhaa education programme" },
            { src: IMG.aboutWomen, alt: "African women collaborating around a tablet" },
          ].map((im, i) => (
            <RevealImage key={im.src} src={im.src} alt={im.alt} delay={i * 0.12} radius={0} imgStyle={{ height: 460 }} />
          ))}
        </div>
      </section>

      <section className="wrap py-[110px]">
        <Reveal className="mb-12 rounded-3xl border border-line bg-white p-10 md:p-12">
          <span className="eyebrow mb-4 block">Our core purpose</span>
          <p className="serif m-0 text-navy" style={{ fontSize: "clamp(30px,3.4vw,50px)", lineHeight: 1.1 }}>
            Bridging the digital divide. Building capabilities. Transforming ideas into impact.
          </p>
        </Reveal>
        <Stagger className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }} gap={0.15}>
          <StaggerItem className="flex min-h-[320px] flex-col gap-5 rounded-3xl bg-navy p-10 text-white transition-transform duration-500 hover:-translate-y-1 md:p-12">
            <span className="eyebrow" style={{ color: "#9CC6FF" }}>Our mission</span>
            <p className="m-0 text-lg leading-[1.65] text-[#E6ECF8]">
              To empower individuals (youth, women/girls and PWD), businesses (private, public, NGO and INGO) and institutions (private and federal) with accessible, practical and industry-relevant technology education, innovative digital solutions and enterprise development opportunities that bridge digital skills gaps, accelerate digital transformation and create pathways to employment, entrepreneurship and sustainable impact.
            </p>
          </StaggerItem>
          <StaggerItem className="flex min-h-[320px] flex-col gap-5 rounded-3xl bg-mist p-10 md:p-12">
            <span className="eyebrow">Our vision</span>
            <p className="m-0 text-lg leading-[1.65] text-ink-2">
              To become a leading African technology and innovation hub driving inclusive digital transformation, nurturing the next generation of technology leaders and building a digitally empowered society where everyone has the opportunity to learn, innovate, create and thrive.
            </p>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="wrap pb-[110px]">
        <Reveal>
          <div className="eyebrow mb-4">Our strategic focus</div>
          <h2 className="h-section mb-14 max-w-[820px]">
            Five pillars driving <span className="serif italic">lasting impact.</span>
          </h2>
        </Reveal>
        <Stagger className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }} gap={0.08}>
          {STRATEGIC_FOCUS.map((item) => (
            <StaggerItem key={item.n} className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-7 transition-shadow duration-500 hover:shadow-[0_20px_50px_-24px_rgba(16,38,83,.35)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: item.bg }}>
                {item.n}
              </span>
              <h3 className="m-0 text-[21px] font-semibold tracking-[-0.02em] text-navy">{item.title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-ink-2">{item.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-mist">
        <div className="wrap py-[110px]">
          <Reveal>
            <div className="eyebrow mb-4">What we stand for</div>
            <h2 className="h-section mb-14 max-w-[820px]">
              Four principles behind <span className="serif italic">every project.</span>
            </h2>
          </Reveal>
          <Stagger className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }} gap={0.1}>
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title} className="group flex flex-col gap-3.5">
                <span className="grid h-12 w-12 place-items-center rounded-[14px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ background: p.bg }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">{p.icon}</svg>
                </span>
                <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="m-0 text-base leading-relaxed text-ink-2">{p.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap py-[110px]">
        <div className="grid items-center gap-16" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <RevealImage src="/leaders/ameerah.jpeg" alt="Portrait of Ameerah Muhammad Ashir, Founder and CEO" className="rounded-[28px]" imgStyle={{ aspectRatio: "4/5", objectPosition: "center 20%" }} />
          <Stagger className="flex flex-col gap-6" gap={0.1}>
            <StaggerItem className="eyebrow">The founder</StaggerItem>
            <StaggerItem>
              <h2 className="m-0 font-bold leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(36px,4vw,60px)" }}>Ameerah Muhammad Ashir</h2>
            </StaggerItem>
            <StaggerItem>
              <p className="m-0 text-lg leading-[1.65] text-ink-2">
                Ameerah founded Faidhaa to remove the barriers that keep talented people out of tech. Recognised for award-winning work in animation and digital advocacy, she pictures a Nigeria where a young girl in Kano has the same opportunities as a developer in Silicon Valley.
              </p>
            </StaggerItem>
            <StaggerItem>
              <blockquote className="serif m-0 text-navy" style={{ fontSize: "clamp(26px,2.4vw,34px)", lineHeight: 1.15 }}>
                “Innovation without inclusion is just progress for the privileged.”
              </blockquote>
            </StaggerItem>
            <StaggerItem className="flex flex-wrap gap-2.5">
              <span className="pill">Spoken at UN summits</span>
              <span className="pill">Award-winning animator</span>
              <span className="pill">Youth mentor</span>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="wrap pb-[110px]">
        <Reveal className="mb-10">
          <div className="eyebrow mb-4">Leadership</div>
          <h2 className="h-section">The team driving the vision.</h2>
        </Reveal>
        <Stagger className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }} gap={0.1}>
          {TEAM.map((m) => (
            <StaggerItem key={m.name} className="card flex flex-col gap-3.5">
              <div className="overflow-hidden rounded-[22px] bg-[#E3E9F6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={`Portrait of ${m.name}`} loading="lazy" className="card-img block aspect-square w-full object-cover" style={{ objectPosition: "center 18%" }} />
              </div>
              <div>
                <div className="text-xl font-semibold">{m.name}</div>
                <div className="mt-1 text-[15px] text-ink-muted">{m.role}</div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap py-[110px]">
          <Reveal>
            <div className="eyebrow mb-4" style={{ color: "#9CC6FF" }}>Our journey</div>
            <h2 className="h-section mb-16">
              From hub to <span className="serif italic">AI company.</span>
            </h2>
          </Reveal>
          <DrawLine />
          <Stagger className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))" }} gap={0.12}>
            {JOURNEY.map((j) => (
              <StaggerItem key={j.y} className="flex flex-col gap-3 pr-6 pt-7">
                <span className="-mt-[34px] h-3 w-3 rounded-full ring-4 ring-navy" style={{ background: j.c }} />
                <span className="text-[40px] font-bold tracking-[-0.04em]">{j.y}</span>
                <strong className="font-semibold">{j.t}</strong>
                <span className="text-[15px] leading-[1.55] text-[#C9D3E6]">{j.d}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap py-[110px]">
        <div className="grid items-start gap-12" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <Reveal>
            <div className="eyebrow mb-4">Global goals</div>
            <h2 className="h-sub">Aligned with the UN Sustainable Development Goals.</h2>
          </Reveal>
          <Stagger className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }} gap={0.06}>
            {SDGS.map(([n, t]) => (
              <StaggerItem key={n} className="rounded-2xl bg-mist p-5 transition-colors duration-300 hover:bg-[#E3E9F6]">
                <div className="text-[28px] font-bold text-royal">{n}</div>
                <div className="mt-1.5 text-[15px]">{t}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap pb-[100px]">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-mist" style={{ padding: "clamp(40px,6vw,88px)" }}>
            <h2 className="m-0 max-w-[760px] font-bold leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(34px,4vw,58px)" }}>
              Let&apos;s build what&apos;s next, together.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link className="btn" href="/contact">Partner with us</Link>
              <Link className="btn ghost" href="/services">See our services</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
