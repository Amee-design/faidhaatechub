import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/site/ContactForm";
import { CONTACT } from "@/lib/site-data";
import { Reveal, RevealImage, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { IMG } from "@/lib/site-data";

export const metadata: Metadata = { title: "Contact" };

const tile = "flex flex-col gap-2 rounded-[20px] bg-mist p-6 text-navy transition-[background-color,transform] duration-300 hover:bg-[#E8EEF9] hover:text-navy";
const tileLabel = "text-[13px] font-semibold uppercase tracking-[.08em] text-royal";

const WAYS = [
  { k: "For organisations", t: "Build or transform", d: "AI products, managed IT, cybersecurity and digital growth.", cta: "See services →", href: "/services" },
  { k: "For teams", t: "Train your people", d: "Corporate and public-sector AI, data and digital skills programmes.", cta: "Training →", href: "/services#training" },
  { k: "For learners", t: "Join a cohort", d: "Data, coding and creative tracks, with scholarships for women and PWDs.", cta: "Apply for training →", href: "/contact?topic=Joining%20a%20cohort" },
  { k: "For funders", t: "Partner or invest", d: "Sponsor a programme, co-design impact projects or join our growth.", cta: "Request our deck →", href: "/contact?topic=Investment", dark: true },
];

export default function ContactPage({ searchParams }: { searchParams?: { topic?: string } }) {
  return (
    <>
      <section className="wrap pb-14 pt-20">
        <Reveal y={12} className="eyebrow mb-7">Contact</Reveal>
        <SplitHeading text="Let's build what's next" className="h-page max-w-[1200px]" />
        <Reveal delay={0.45}>
          <p className="serif lede mt-9 max-w-[820px] text-ink-2">
            Partners, investors, clients and future students: tell us what you have in mind and we&apos;ll get back within two working days.
          </p>
        </Reveal>
      </section>

      <section className="wrap pb-[100px] pt-6">
        <div className="grid items-start gap-10" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}>
          <div className="flex flex-col gap-6">
            <RevealImage src={IMG.contactTeam} alt="Group of young professionals meeting in a bright office" className="rounded-[28px]" imgStyle={{ aspectRatio: "16/11" }} />
            <Stagger className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }} gap={0.08}>
              <StaggerItem>
                <a href={`mailto:${CONTACT.email}`} className={tile}>
                  <span className={tileLabel}>Email</span>
                  <span className="break-all text-base font-semibold">{CONTACT.email}</span>
                </a>
              </StaggerItem>
              <StaggerItem>
                <a href={CONTACT.phoneHref} className={tile}>
                  <span className={tileLabel}>Call</span>
                  <span className="text-lg font-semibold">{CONTACT.phone}</span>
                </a>
              </StaggerItem>
              <StaggerItem>
                <a href={CONTACT.whatsappHref} className={tile}>
                  <span className={tileLabel}>WhatsApp</span>
                  <span className="text-lg font-semibold">{CONTACT.whatsapp}</span>
                </a>
              </StaggerItem>
              <StaggerItem>
                <div className={tile}>
                  <span className={tileLabel}>Visit</span>
                  <span className="text-lg font-semibold">{CONTACT.city}</span>
                  {/* TODO: add the street address */}
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          <ContactForm key={searchParams?.topic ?? "default"} initialTopic={searchParams?.topic} />
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap py-[100px]">
          <Reveal>
            <div className="eyebrow mb-4">Ways to work with us</div>
            <h2 className="h-section mb-12">Pick your <span className="serif italic">starting point.</span></h2>
          </Reveal>
          <Stagger className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }} gap={0.1}>
            {WAYS.map((w) => (
              <StaggerItem
                key={w.k}
                className={`flex min-h-[260px] flex-col gap-3.5 rounded-3xl p-8 transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgba(16,38,83,.4)] ${w.dark ? "bg-navy text-white" : "bg-white"}`}
              >
                <span className="text-sm font-semibold" style={{ color: w.dark ? "#9CC6FF" : "#0845B5" }}>{w.k}</span>
                <h3 className="m-0 text-[26px] font-semibold tracking-[-0.02em]">{w.t}</h3>
                <p className="m-0 flex-1 text-base leading-[1.55]" style={{ color: w.dark ? "#C9D3E6" : "#3C4760" }}>{w.d}</p>
                <Link href={w.href} className="inline-flex min-h-11 items-center font-semibold" style={w.dark ? { color: "#9CC6FF" } : undefined}>
                  {w.cta}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
