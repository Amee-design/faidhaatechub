import type { Metadata } from "next";
import Link from "next/link";
import { CorporateAreasGrid, CourseGrid } from "@/components/site/CoursesShowcase";
import ProposalForm from "@/components/site/ProposalForm";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import {
  CORPORATE_TRAINING_AREAS,
  COURSE_INCLUSIONS,
  CUSTOM_TECH_SOLUTIONS,
  ENGAGEMENT_MODELS,
  PROFESSIONAL_COURSES,
} from "@/lib/courses-data";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Professional and diploma courses, corporate technology training, and custom corporate technology solutions from Faidhaa Innovation Hub.",
};

export default function CoursesPage() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-12 pt-20">
        <Reveal y={12} className="eyebrow mb-7">
          Courses &amp; Corporate Training
        </Reveal>
        <SplitHeading
          text="Professional & Diploma Courses"
          className="h-page max-w-[1200px]"
        />
        <div
          className="mt-10 grid items-end gap-8"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}
        >
          <Reveal delay={0.45}>
            <p className="serif lede text-navy">
              A practical, career-focused learning experience designed to help individuals gain in-demand digital skills, build professional portfolios, access employment opportunities and launch sustainable businesses.
            </p>
          </Reveal>
          <Reveal delay={0.55}>
            <p className="m-0 text-lg leading-relaxed text-ink-2">
              Our programmes are designed for youth, women, girls and Persons with Disabilities (PWD), with practical learning, accessible delivery and industry-relevant projects.
            </p>
          </Reveal>
        </div>

        <Stagger as="div" className="mt-10 flex flex-wrap gap-2.5" gap={0.05}>
          {[
            { label: "Professional / Diploma Courses", href: "#professional" },
            { label: "What Every Course Includes", href: "#included" },
            { label: "Corporate Training", href: "#corporate" },
            { label: "Custom Tech Solutions", href: "#solutions" },
            { label: "Delivery Models", href: "#models" },
            { label: "Request a Proposal", href: "#proposal" },
          ].map((item) => (
            <StaggerItem as="span" key={item.href}>
              <a className="pill" href={item.href}>
                {item.label}
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Category 1: Professional / Diploma Courses */}
      <section id="professional" className="wrap scroll-mt-32 border-t border-line-2 py-16">
        <Reveal className="mb-12 flex flex-col gap-4">
          <span className="eyebrow">Category 1 · Individual Enrolment · Practical Training · Career Development</span>
          <h2 className="h-section max-w-[900px]">
            Professional &amp; <span className="serif italic">Diploma Courses</span>
          </h2>
          <p className="m-0 max-w-[760px] text-lg leading-relaxed text-ink-2">
            Each course includes structured lessons, practical assignments, guided projects, assessments and a final portfolio or capstone project.
          </p>
        </Reveal>

        <CourseGrid courses={PROFESSIONAL_COURSES} />
      </section>

      {/* What every course includes */}
      <section id="included" className="scroll-mt-32 bg-mist">
        <div className="wrap py-[90px]">
          <div
            className="grid items-start gap-12"
            style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}
          >
            <Reveal>
              <div className="eyebrow mb-4">Programme Standard</div>
              <h2 className="h-sub mb-5">What every professional course includes.</h2>
              <p className="m-0 text-sm leading-relaxed text-ink-muted">
                All prices are proposed programme tuition fees per learner in Nigerian Naira. Any external certification examination, examination voucher or specialised equipment cost will be communicated separately.
              </p>
            </Reveal>
            <Stagger
              className="grid gap-3.5"
              style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}
              gap={0.07}
            >
              {COURSE_INCLUSIONS.map((inc) => (
                <StaggerItem
                  key={inc}
                  className="flex items-start gap-3 rounded-2xl bg-white p-5 text-[15px] leading-snug text-ink-2"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-bright"
                    aria-hidden="true"
                  />
                  <span>{inc}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Category 2: Corporate Training & Technology Solutions */}
      <section id="corporate" className="wrap scroll-mt-32 py-[100px]">
        <Reveal className="mb-12 flex flex-col gap-4">
          <span className="eyebrow">Category 2 · For Private Sector · NGOs · INGOs · Government · Institutions</span>
          <h2 className="h-section max-w-[920px]">
            Corporate Training &amp; <span className="serif italic">Technology Solutions</span>
          </h2>
          <p className="m-0 max-w-[780px] text-lg leading-relaxed text-ink-2">
            Faidhaa partners with organisations to strengthen workforce capabilities, improve operational efficiency, modernise systems and deliver technology-enabled solutions. We offer customised corporate training, enterprise technology programmes and managed digital services.
          </p>
        </Reveal>

        <div className="mb-8">
          <h3 className="m-0 text-[26px] font-bold tracking-[-0.025em] text-navy">
            A. Corporate Technology &amp; Professional Skills Training
          </h3>
        </div>

        <CorporateAreasGrid areas={CORPORATE_TRAINING_AREAS} />
      </section>

      {/* B. Custom Corporate Technology Solutions */}
      <section id="solutions" className="scroll-mt-32 bg-navy-deep text-white">
        <div className="wrap py-[100px]">
          <Reveal className="mb-12 flex flex-col gap-4">
            <span className="eyebrow" style={{ color: "#9CC6FF" }}>
              B. Custom Corporate Technology Solutions
            </span>
            <h2 className="h-section max-w-[820px]">
              Beyond training, built for your organisation.
            </h2>
            <p className="m-0 max-w-[680px] text-lg leading-relaxed text-[#C9D3E6]">
              Faidhaa provides technology services tailored to organisational needs.
            </p>
          </Reveal>

          <Stagger
            className="grid gap-5"
            style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}
            gap={0.08}
          >
            {CUSTOM_TECH_SOLUTIONS.map((sol) => (
              <StaggerItem
                key={sol.title}
                className="flex flex-col gap-3 rounded-3xl border border-navy-line bg-navy/60 p-8 transition-colors duration-300 hover:border-bright"
              >
                <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em] text-white">
                  {sol.title}
                </h3>
                <p className="m-0 text-[15px] leading-relaxed text-[#C9D3E6]">
                  {sol.desc}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* C. Corporate Engagement & Delivery Models */}
      <section id="models" className="wrap scroll-mt-32 py-[100px]">
        <div
          className="grid items-start gap-12"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}
        >
          <Reveal>
            <span className="eyebrow mb-4 block">C. Engagement &amp; Delivery</span>
            <h2 className="h-sub mb-5">Corporate engagement &amp; delivery models.</h2>
            <p className="m-0 text-base leading-relaxed text-ink-2">
              Choose the format and duration that fits your team size, schedule and operational goals.
            </p>
            <div className="mt-8">
              <Link href="#proposal" className="btn">
                Request a proposal
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-mist">
                    <th className="px-6 py-4 text-sm font-semibold text-navy">Programme</th>
                    <th className="px-6 py-4 text-sm font-semibold text-navy">Delivery</th>
                  </tr>
                </thead>
                <tbody>
                  {ENGAGEMENT_MODELS.map((row) => (
                    <tr
                      key={row.programme}
                      className="border-b border-line last:border-b-0"
                    >
                      <td className="px-6 py-4 text-[15px] font-medium text-navy">
                        {row.programme}
                      </td>
                      <td className="px-6 py-4 text-[15px] font-semibold text-royal">
                        {row.delivery}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proposal Form */}
      <section id="proposal" className="wrap scroll-mt-32 pb-[100px]">
        <ProposalForm />
      </section>
    </>
  );
}
