import Link from "next/link";
import { LetterRise, Reveal } from "./motion";
import { CONTACT } from "@/lib/site-data";


const linkCls = "text-[#C9D3E6] hover:text-white transition-colors w-fit";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-[#C9D3E6]">
      <div className="wrap pb-8 pt-20">
        <Reveal className="grid gap-10" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
          <div className="span2 flex min-w-0 flex-col gap-5" style={{ gridColumn: "span 2" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-light.png" alt="Faidhaa Innovation Hub" className="h-12 w-auto self-start" />
            <p className="m-0 max-w-[380px] text-[15px] leading-relaxed">
              Bridging the digital divide. Building capabilities. Transforming ideas into impact.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-[15px]">
            <strong className="font-semibold text-white">Company</strong>
            <Link href="/about" className={linkCls}>About</Link>
            <Link href="/courses" className={linkCls}>Courses</Link>
            <Link href="/impact" className={linkCls}>Impact &amp; projects</Link>
            <Link href="/contact" className={linkCls}>Careers &amp; cohorts</Link>
            <Link href="/contact" className={linkCls}>Contact</Link>
          </div>
          <div className="flex flex-col gap-3 text-[15px]">
            <strong className="font-semibold text-white">Services</strong>
            <Link href="/services#ai" className={linkCls}>AI &amp; intelligent systems</Link>
            <Link href="/services#transform" className={linkCls}>Managed IT</Link>
            <Link href="/services#security" className={linkCls}>Cybersecurity</Link>
            <Link href="/services#training" className={linkCls}>Training</Link>
            <Link href="/services#studio" className={linkCls}>Creative studio</Link>
          </div>
          <div className="flex flex-col gap-3 text-[15px]">
            <strong className="font-semibold text-white">Get in touch</strong>
            <a href={`mailto:${CONTACT.email}`} className={linkCls}>faidhaainnovationshub<wbr />@gmail.com</a>
            <a href={CONTACT.phoneHref} className={linkCls}>{CONTACT.phone}</a>
            <a href={CONTACT.whatsappHref} className={linkCls}>WhatsApp {CONTACT.whatsapp}</a>
            <span>{CONTACT.city}</span>
          </div>
        </Reveal>

        <LetterRise
          text="FAIDHAA"
          className="mt-[72px] select-none font-extrabold text-navy-soft"
          style={{ fontSize: "clamp(80px,17.5vw,260px)", letterSpacing: "-.06em", lineHeight: 0.8 }}
        />

        <div className="mt-7 flex flex-wrap justify-between gap-4 border-t border-navy-line pt-6 text-[13px] text-[#8C9AB8]">
          <span>© {new Date().getFullYear()} Faidhaa Innovation Hub. All rights reserved.</span>
          <span className="flex gap-5">
            <Link href="/" className="text-[#8C9AB8] hover:text-white">Privacy</Link>
            <Link href="/" className="text-[#8C9AB8] hover:text-white">Terms</Link>
            <Link href="/" className="text-[#8C9AB8] hover:text-white">Cookies</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
