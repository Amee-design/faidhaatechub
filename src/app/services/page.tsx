import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealImage, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { IMG } from "@/lib/site-data";

export const metadata: Metadata = { title: "Services" };

type Practice = {
  id: string;
  label: string;
  title: string;
  body: string;
  items: string[];
  img: string;
  alt: string;
  imageFirst?: boolean;
  dark?: boolean;
};

const PRACTICES: Practice[] = [
  {
    id: "ai", label: "01 · AI & Intelligent Systems", title: "Products that think and scale.",
    body: "We design and build AI-powered platforms around your data and the way your teams already work.",
    items: ["AI chatbots & virtual assistants", "Predictive analytics", "Recommendation engines", "Computer vision", "Natural language processing", "Generative AI tools", "AI dashboards & automation", "Enterprise AI integrations"],
    img: IMG.svcAi, alt: "Women at computers during a Faidhaa ICT training in Abuja",
  },
  {
    id: "transform", label: "02 · Digital Transformation & Managed IT", title: "A long-term technology operations partner.",
    body: "We move organisations onto intelligent, automated systems, then keep them secure, current and reliable.",
    items: ["Transformation strategy", "Legacy modernisation & migration", "Cloud: AWS, Azure, GCP", "Process automation (AI + RPA)", "24/7 monitoring & support", "DevOps & CI/CD", "Database administration", "Uptime & scaling"],
    img: IMG.svcTransform, alt: "Corporate team in a strategy meeting", imageFirst: true,
  },
  {
    id: "security", label: "03 · Cybersecurity", title: "Secure by design, not just after deployment.",
    body: "End-to-end protection for your infrastructure, data, applications and users.",
    items: ["Risk assessment & audits", "Penetration testing", "Zero-trust architecture", "Identity & access management", "AI threat detection", "Incident response", "ISO 27001 & GDPR readiness", "DevSecOps"],
    img: IMG.svcSecurity, alt: "Server lit in blue inside a data centre", dark: true,
  },
  {
    id: "training", label: "04 · Technology Education & Corporate Training", title: "Skills for the people who'll run Africa's future.",
    body: "Academies for youth and upskilling for teams, with scholarships for women and persons with disabilities.",
    items: ["ICT & STEM Academy", "AI & data science tracks", "Coding & hardware", "Corporate AI upskilling", "Public sector training", "Inclusive STEM Fellowship"],
    img: IMG.svcTraining, alt: "Students learning on laptops in a Faidhaa classroom", imageFirst: true,
  },
  {
    id: "studio", label: "05 · Multimedia & Creative Studio", title: "Visual storytelling that builds trust.",
    body: "Creativity, AI and strategy combined to make content people stop and watch.",
    items: ["Cinematic video & drone", "2D/3D animation", "Motion graphics", "Documentary & brand films", "Event coverage & live streams", "Corporate photography"],
    img: IMG.svcStudio, alt: "Camera crew filming with a professional rig",
  },
  {
    id: "products", label: "06 · Custom Products & Digital Growth", title: "From MVP to market leader.",
    body: "We ship the product, then grow it with AI-driven marketing intelligence.",
    items: ["iOS & Android apps", "Web apps, SaaS & portals", "Learning management systems", "E-commerce platforms", "AI brand strategy", "SEO & AI search (AEO/GEO)"],
    img: IMG.svcProducts, alt: "Two women in a product planning session", imageFirst: true,
  },
];

const SHORT: Record<string, string> = {
  ai: "01 AI & Intelligent Systems",
  transform: "02 Transformation & Managed IT",
  security: "03 Cybersecurity",
  training: "04 Education & Training",
  studio: "05 Creative Studio",
  products: "06 Products & Growth",
};

const STEPS = [
  ["Step 1", "Discover", "Audit your systems, people and goals."],
  ["Step 2", "Design", "Shape the roadmap and the experience."],
  ["Step 3", "Build", "Ship in short, visible sprints."],
  ["Step 4", "Secure & train", "Harden it and skill up your team."],
  ["Step 5", "Manage", "Monitor, maintain and improve, 24/7."],
];

const TECH = ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Vue", "Angular", "Java", "C# / .NET", "Go", "PHP / Laravel", "Oracle APEX", "Flutter", "React Native", "Swift", "Kotlin", "PostgreSQL", "MySQL", "MongoDB", "GraphQL", "AWS", "Azure", "GCP", "WordPress", "Shopify"];

function PracticeBlock({ p }: { p: Practice }) {
  const text = (
    <Stagger className="flex flex-col gap-[22px]" gap={0.08}>
      <StaggerItem as="span" className="text-[15px] font-semibold" style={{ color: p.dark ? "#9CC6FF" : "#0845B5" }}>{p.label}</StaggerItem>
      <StaggerItem><h2 className="h-practice">{p.title}</h2></StaggerItem>
      <StaggerItem>
        <p className="m-0 text-lg leading-relaxed" style={{ color: p.dark ? "#C9D3E6" : "#3C4760" }}>{p.body}</p>
      </StaggerItem>
      <StaggerItem>
        <ul className="m-0 grid list-none gap-x-6 p-0 text-base" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          {p.items.map((it) => (
            <li key={it} className="group flex items-center gap-2.5 border-b py-3" style={{ borderColor: p.dark ? "#22396B" : "#E7EBF3" }}>
              <span className="h-1.5 w-1.5 rounded-full bg-bright transition-transform duration-300 group-hover:scale-150" aria-hidden="true" />
              {it}
            </li>
          ))}
        </ul>
      </StaggerItem>
    </Stagger>
  );
  const image = <RevealImage src={p.img} alt={p.alt} className="rounded-[28px]" imgStyle={{ aspectRatio: "5/4" }} />;
  return (
    <div className="grid items-center gap-14" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
      {p.imageFirst ? (<>{image}{text}</>) : (<>{text}{image}</>)}
    </div>
  );
}

export default function ServicesPage() {
  const [ai, transform, security, training, studio, products] = PRACTICES;
  return (
    <>
      <section className="wrap pb-12 pt-20">
        <Reveal y={12} className="eyebrow mb-7">Services</Reveal>
        <SplitHeading text="Build, secure, scale and tell the story" className="h-page max-w-[1240px]" />
        <Reveal delay={0.5}>
          <p className="serif lede mt-10 max-w-[900px] text-ink-2">Six practices that work as one partner, from the first strategy session to 24/7 managed support.</p>
        </Reveal>
        <Stagger as="div" className="mt-11 flex flex-wrap gap-2.5" gap={0.05}>
          {PRACTICES.map((p) => (
            <StaggerItem as="span" key={p.id}>
              <a className="pill" href={`#${p.id}`}>{SHORT[p.id]}</a>
            </StaggerItem>
          ))}
          <StaggerItem as="span">
            <Link className="pill" href="/courses">View courses &amp; fees →</Link>
          </StaggerItem>
        </Stagger>
      </section>

      <section id="ai" className="wrap scroll-mt-32 border-t border-line-2 py-16"><PracticeBlock p={ai} /></section>
      <section id="transform" className="wrap scroll-mt-32 border-t border-line-2 py-16"><PracticeBlock p={transform} /></section>

      <section id="security" className="mt-16 scroll-mt-32 bg-navy-deep text-white">
        <div className="wrap py-[100px]"><PracticeBlock p={security} /></div>
      </section>

      <section id="training" className="wrap scroll-mt-32 pb-16 pt-[100px]"><PracticeBlock p={training} /></section>
      <section id="studio" className="wrap scroll-mt-32 border-t border-line-2 py-16"><PracticeBlock p={studio} /></section>
      <section id="products" className="wrap scroll-mt-32 border-t border-line-2 pb-[100px] pt-16"><PracticeBlock p={products} /></section>

      <section className="bg-mist">
        <div className="wrap py-[100px]">
          <Reveal>
            <div className="eyebrow mb-4">How we work</div>
            <h2 className="h-section mb-14">Five steps, <span className="serif italic">one team.</span></h2>
          </Reveal>
          <Stagger className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }} gap={0.1}>
            {STEPS.map(([s, t, d], i) => {
              const last = i === STEPS.length - 1;
              return (
                <StaggerItem key={s} className={`flex min-h-[200px] flex-col gap-3 rounded-[22px] p-7 shadow-[0_0_0_0_rgba(16,38,83,0)] transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(16,38,83,.35)] ${last ? "bg-navy text-white" : "bg-white"}`}>
                  <span className="text-sm font-semibold" style={{ color: last ? "#9CC6FF" : "#0845B5" }}>{s}</span>
                  <h3 className="m-0 text-2xl font-semibold tracking-[-0.02em]">{t}</h3>
                  <p className="m-0 text-[15px] leading-[1.55]" style={{ color: last ? "#C9D3E6" : "#3C4760" }}>{d}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="wrap py-[100px]">
        <div className="grid items-start gap-12" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          <Reveal>
            <div className="eyebrow mb-4">Technologies</div>
            <h2 className="h-sub">We build, fix and maintain across your stack.</h2>
            <p className="mb-0 mt-5 text-[17px] leading-relaxed text-ink-2">Specialists in debugging, optimisation and enterprise-grade maintenance.</p>
          </Reveal>
          <Stagger className="flex flex-wrap content-start gap-2 text-sm font-medium" gap={0.025}>
            {TECH.map((t) => (
              <StaggerItem as="span" key={t} className="pill">{t}</StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap pb-[100px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-navy text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.heroConsultant} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
            <div className="relative flex flex-wrap items-end justify-between gap-8" style={{ padding: "clamp(40px,7vw,100px)" }}>
              <h2 className="m-0 max-w-[760px] font-bold" style={{ fontSize: "clamp(36px,4.6vw,68px)", lineHeight: 0.98, letterSpacing: "-.045em" }}>
                Have a project in mind? Let&apos;s scope it together.
              </h2>
              <Link className="btn light" href="/contact?topic=A%20project">Book a discovery call</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
