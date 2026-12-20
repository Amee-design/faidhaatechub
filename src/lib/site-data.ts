export const IMG = {
  heroHijab: "/images/hero-hijab-laptop.jpg",
  heroConsultant: "/images/hero-consultant.jpg",
  heroLab: "/images/hero-computer-lab.jpg",
  heroVideo: "/images/hero-videographer-african.jpg", // Unsplash License: unsplash.com/photos/C_aK3lrKDsE
  caseHealth: "/images/case-health.jpg",
  caseEducation: "/images/case-education.jpg",
  caseAgri: "/images/case-agriculture.jpg",
  inclusion: "/images/inclusion-class.jpg",
  ctaCommunity: "/images/cta-community.jpg",
  aboutTeam: "/images/about-women-class.jpg",
  aboutSchool: "/images/about-schoolchildren.jpg",
  aboutWomen: "/images/about-women-collab.jpg",
  svcAi: "/images/svc-ai-abuja-women.jpg",
  svcTransform: "/images/svc-transform.jpg",
  svcSecurity: "/images/svc-security.jpg",
  svcTraining: "/images/svc-training.jpg",
  svcStudio: "/images/svc-studio-african-crew.jpg", // Unsplash License: unsplash.com/photos/rJ1zkdSP_qQ
  svcProducts: "/images/svc-products.jpg",
  impactSpeaker: "/images/impact-training-hall.jpg",
  impactCommunity: "/images/impact-community.jpg",
  contactTeam: "/images/contact-team.jpg",
};

export const PRACTICES = [
  { n: "01", id: "ai", title: "AI & Intelligent Systems", desc: "Chatbots, predictive analytics, computer vision and generative AI, built around how you actually work." },
  { n: "02", id: "transform", title: "Digital Transformation & Managed IT", desc: "Modernise legacy systems, move to the cloud, automate processes, then keep it all running 24/7." },
  { n: "03", id: "security", title: "Cybersecurity", desc: "Audits, penetration testing, zero-trust and compliance. Secure by design, not after launch." },
  { n: "04", id: "training", title: "Technology Education & Corporate Training", desc: "AI, data and coding academies for youth, plus upskilling programmes for teams and public servants." },
  { n: "05", id: "studio", title: "Multimedia & Creative Studio", desc: "Film, drone, photography and 2D/3D animation that tell your story with craft." },
  { n: "06", id: "products", title: "Custom Products & Digital Growth", desc: "Web and mobile apps, learning platforms, e-commerce and AI-driven brand growth." },
];

export const PARTNERS = ["UNICEF", "WHO", "UNIDO", "UNFPA", "NITDA", "Google", "Microsoft"];

export type Project = {
  cat: "Healthcare" | "Technology" | "Education" | "Agriculture" | "Creative" | "Community";
  partner: string;
  year: string;
  status: string;
  title: string;
  desc: string;
  impact: string;
  img: string;
  alt: string;
};

export const PROJECTS: Project[] = [
  { cat: "Healthcare", partner: "WHO / UNFPA", year: "2024", status: "Active", title: "From isolated rural clinics to a connected care network", desc: "A telemedicine platform linking rural health workers with specialists in underserved areas.", impact: "500+ rural clinics connected", img: IMG.caseHealth, alt: "Health worker with two children outside a rural clinic" },
  { cat: "Technology", partner: "UNIDO", year: "2023", status: "Active", title: "From paper batch records to digital quality control", desc: "Digitising pharmaceutical production lines so local manufacturers meet global quality standards.", impact: "12 manufacturers supported", img: IMG.heroConsultant, alt: "Consultant presenting production data to a team" },
  { cat: "Education", partner: "Faidhaa", year: "2024", status: "Active", title: "From first line of code to first job in data", desc: "A six-month data science fellowship for women and persons with disabilities.", impact: "80% job placement", img: IMG.caseEducation, alt: "Young woman in a hijab coding on a laptop" },
  { cat: "Agriculture", partner: "Local farmers co-op", year: "2024", status: "Active", title: "From guesswork to data-driven harvests", desc: "IoT soil sensors and crop insights for smallholder farmers.", impact: "45% higher yields", img: IMG.caseAgri, alt: "Smiling farmer in Kaduna holding fresh produce" },
  { cat: "Creative", partner: "Faidhaa Creative Studio", year: "2024", status: "Active", title: "From sketchbook to studio-grade 3D", desc: "World-class animation and 3D production training for African animators.", impact: "50+ animators trained", img: IMG.heroVideo, alt: "Videographer setting up a cinema camera" },
  { cat: "Community", partner: "Faidhaa", year: "2025", status: "In progress", title: "From no access to neighbourhood tech hubs", desc: "Digital access centres for underserved communities across Northern Nigeria.", impact: "2 hubs operational", img: IMG.aboutSchool, alt: "Secondary school students in a classroom session" },
];

export const CONTACT = {
  email: "faidhaainnovationshub@gmail.com",
  phone: "0701 875 8273",
  phoneHref: "tel:+2347018758273",
  whatsapp: "0818 403 1178",
  whatsappHref: "https://wa.me/2348184031178",
  city: "Lagos, Nigeria",
};
