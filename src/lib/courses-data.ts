import { IMG } from "./site-data";

export type Course = {
  id: string;
  number: string;
  title: string;
  price: string;
  duration: string;
  delivery: string;
  overview: string;
  learn: string[];
  projects: string;
  outcome: string;
  img: string;
  alt: string;
};

export const PROFESSIONAL_COURSES: Course[] = [
  {
    id: "software-development",
    number: "01",
    title: "Software Development",
    price: "₦50,000",
    duration: "12 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn to design, develop, test and deploy functional software, websites and digital applications from concept to completion.",
    learn: [
      "Programming fundamentals and problem-solving.",
      "HTML5, CSS3 and JavaScript.",
      "Front-end development with React.",
      "Back-end development with Python and APIs.",
      "Database design, SQL and data management.",
      "Git, GitHub and collaborative development.",
      "Responsive web and application development.",
      "Software testing, debugging and deployment.",
    ],
    projects:
      "Personal portfolio, business website, database-driven application and a full-stack application.",
    outcome: "Software development portfolio and practical project experience.",
    img: IMG.caseEducation,
    alt: "Young woman developer writing code on a laptop",
  },
  {
    id: "ai-robotics-automation",
    number: "02",
    title: "AI & Robotics Automation",
    price: "₦120,000",
    duration: "12 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Develop practical skills in artificial intelligence, intelligent systems, robotics and automation to solve real-world problems and build smart technology solutions.",
    learn: [
      "AI fundamentals and responsible AI applications.",
      "Generative AI and prompt engineering.",
      "Python programming for AI.",
      "Machine learning fundamentals.",
      "Robotics principles and system design.",
      "Electronics, sensors and microcontrollers.",
      "Arduino and IoT fundamentals.",
      "Robotic programming and automation.",
      "Intelligent systems and practical AI integration.",
    ],
    projects:
      "AI-powered applications, automated systems, sensor-based prototypes and robotics projects.",
    outcome:
      "AI and robotics project portfolio with practical automation experience.",
    img: IMG.svcAi,
    alt: "Participants learning AI and technology systems in a training lab",
  },
  {
    id: "agile-project-management",
    number: "03",
    title: "Agile & Project Management",
    price: "₦75,000",
    duration: "8 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn to plan, manage, coordinate and deliver projects using modern project management frameworks and Agile methodologies.",
    learn: [
      "Project initiation, planning and execution.",
      "Scope, budget, scheduling and resource management.",
      "Risk and stakeholder management.",
      "Project monitoring, evaluation and reporting.",
      "Agile principles, Scrum and Kanban.",
      "Sprint planning and product backlogs.",
      "Jira, Trello and project management tools.",
      "Project documentation and team leadership.",
    ],
    projects:
      "Project charter, work plan, project budget, Agile sprint and final project report.",
    outcome:
      "Practical project management experience and Agile delivery portfolio.",
    img: IMG.svcTransform,
    alt: "Project team collaborating around a strategy table",
  },
  {
    id: "2d-3d-animation",
    number: "04",
    title: "2D & 3D Animation",
    price: "₦85,000",
    duration: "10 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Master the creative and technical process of producing animated content, digital characters, motion graphics and 3D visual experiences.",
    learn: [
      "Principles of animation and visual storytelling.",
      "2D character design and animation.",
      "3D modelling, texturing and materials.",
      "Rigging, lighting and rendering.",
      "Character movement and scene composition.",
      "Motion graphics and visual effects.",
      "Animation production workflows.",
      "Introduction to Blender and industry tools.",
    ],
    projects:
      "Animated characters, 2D explainer video, 3D product animation and short animated film.",
    outcome: "Animation showreel and creative portfolio.",
    img: IMG.svcStudio,
    alt: "Creative production crew working on visual media",
  },
  {
    id: "cinematography-photography",
    number: "05",
    title: "Cinematography & Photography",
    price: "₦75,000",
    duration: "8 weeks",
    delivery: "Physical / Hybrid",
    overview:
      "Develop professional visual production skills for filmmaking, photography, documentaries, digital media and commercial storytelling.",
    learn: [
      "Camera operation and equipment handling.",
      "Photography principles and composition.",
      "Lighting, exposure and camera settings.",
      "Cinematography and shot planning.",
      "Video production and directing.",
      "Audio recording and sound fundamentals.",
      "Documentary and interview production.",
      "Photo editing, colour grading and post-production.",
    ],
    projects:
      "Portrait portfolio, promotional video, documentary footage and short film production.",
    outcome: "Photography portfolio and video production reel.",
    img: IMG.heroVideo,
    alt: "Videographer setting up a cinema camera",
  },
  {
    id: "devops-cloud-engineering",
    number: "06",
    title: "DevOps & Cloud Engineering",
    price: "₦100,000",
    duration: "10 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn how to build, deploy, automate and maintain modern software infrastructure using DevOps practices and cloud technologies.",
    learn: [
      "Linux and command-line administration.",
      "Git and collaborative version control.",
      "Continuous Integration and Continuous Deployment (CI/CD).",
      "Docker and containerisation.",
      "Kubernetes fundamentals.",
      "Cloud computing and infrastructure.",
      "Infrastructure as Code fundamentals.",
      "Monitoring, logging and system reliability.",
      "Deployment automation and security practices.",
    ],
    projects:
      "Automated deployment pipeline, containerised application and cloud-hosted project.",
    outcome: "DevOps project portfolio and deployment experience.",
    img: IMG.heroLab,
    alt: "Students working on cloud and engineering systems in a computer lab",
  },
  {
    id: "multimedia-digital-media",
    number: "07",
    title: "Multimedia Production & Digital Media",
    price: "₦75,000",
    duration: "8 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Build creative and technical skills for producing professional digital content across video, graphics, audio and interactive media.",
    learn: [
      "Graphic design and visual communication.",
      "Video editing and post-production.",
      "Motion graphics and visual effects.",
      "Audio editing and sound production.",
      "Digital storytelling and content development.",
      "Social media content production.",
      "Multimedia branding and presentation.",
      "Introduction to interactive digital content.",
    ],
    projects:
      "Brand identity, promotional video, social media campaign and multimedia presentation.",
    outcome: "Professional multimedia portfolio.",
    img: IMG.svcProducts,
    alt: "Creative team planning digital media and product storytelling",
  },
  {
    id: "cybersecurity-ethical-hacking",
    number: "08",
    title: "Cybersecurity & Ethical Hacking",
    price: "₦100,000",
    duration: "10 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Develop the knowledge and practical skills required to protect digital systems, networks, applications and organisational information.",
    learn: [
      "Cybersecurity principles and security frameworks.",
      "Network security and administration.",
      "Linux and system security.",
      "Threat intelligence and vulnerability assessment.",
      "Ethical hacking fundamentals in authorised labs.",
      "Web application security.",
      "Data protection and privacy.",
      "Incident response and security monitoring.",
      "Security awareness and risk management.",
    ],
    projects:
      "Security assessment, network protection exercise and incident response simulation.",
    outcome: "Cybersecurity practical portfolio and foundational security knowledge.",
    img: IMG.svcSecurity,
    alt: "Server infrastructure lit in blue representing cybersecurity",
  },
  {
    id: "qa-software-testing",
    number: "09",
    title: "Quality Assurance & Software Testing",
    price: "₦75,000",
    duration: "8 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn to evaluate software quality, identify defects and ensure that digital products meet functional, technical and user requirements.",
    learn: [
      "Software Development Life Cycle (SDLC).",
      "Software testing principles and methodologies.",
      "Manual testing and test case development.",
      "Functional and non-functional testing.",
      "Bug reporting and defect tracking.",
      "API testing fundamentals.",
      "Automation testing with industry tools.",
      "Selenium and test management tools.",
      "Agile testing and quality processes.",
    ],
    projects:
      "Test plans, test cases, bug reports and automated testing exercises.",
    outcome: "Software testing portfolio and QA practical experience.",
    img: IMG.svcTraining,
    alt: "Learners testing and reviewing software on laptops",
  },
  {
    id: "big-data-analytics",
    number: "10",
    title: "Big Data Analytics & Data Engineering",
    price: "₦100,000",
    duration: "10 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn to collect, process, analyse and interpret large datasets to support business intelligence, research and data-driven decision-making.",
    learn: [
      "Data analysis and statistical foundations.",
      "Advanced Excel and SQL.",
      "Python for data analytics.",
      "Data cleaning and transformation.",
      "Data visualisation with Power BI.",
      "Data warehousing and database systems.",
      "Big data concepts and distributed processing.",
      "Introduction to Apache Spark and cloud data platforms.",
      "Data pipelines and reporting.",
    ],
    projects:
      "Data dashboards, business intelligence reports and data analysis projects.",
    outcome: "Data analytics portfolio and practical data management skills.",
    img: IMG.heroConsultant,
    alt: "Consultant presenting data analytics insights to a team",
  },
  {
    id: "business-analysis-transformation",
    number: "11",
    title: "Business Analysis & Digital Transformation",
    price: "₦75,000",
    duration: "8 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Learn to identify business needs, analyse organisational processes and translate business challenges into practical technology and operational solutions.",
    learn: [
      "Business analysis principles and frameworks.",
      "Requirements gathering and documentation.",
      "Business process modelling and mapping.",
      "Stakeholder analysis and engagement.",
      "Gap analysis and problem-solving.",
      "Use cases and user stories.",
      "Data-driven business decisions.",
      "Digital transformation strategies.",
      "Business analysis tools and reporting.",
    ],
    projects:
      "Business requirements document, process map, gap analysis and digital transformation plan.",
    outcome: "Business analysis portfolio and practical consulting skills.",
    img: IMG.aboutWomen,
    alt: "Professionals analysing digital transformation workflows on a tablet",
  },
  {
    id: "enterprise-pathway-accelerator",
    number: "12",
    title: "Enterprise Pathway & Entrepreneur Accelerator",
    price: "₦150,000",
    duration: "12 weeks",
    delivery: "Online / Physical / Hybrid",
    overview:
      "Turn ideas, skills and early-stage ventures into sustainable businesses. This programme supports aspiring entrepreneurs and early-stage founders through business development, enterprise management and market readiness.",
    learn: [
      "Opportunity identification and idea validation.",
      "Design thinking and customer discovery.",
      "Business model development and the Business Model Canvas.",
      "Market research and competitor analysis.",
      "Product development and MVP creation.",
      "Financial literacy, budgeting and pricing.",
      "Sales, marketing and customer acquisition.",
      "Business operations and management.",
      "Pitch development and fundraising readiness.",
      "Digital business tools and automation.",
      "Growth strategy, partnerships and scaling.",
    ],
    projects:
      "Validated business concept, business model, go-to-market strategy, financial plan and investor pitch deck.",
    outcome:
      "Enterprise-ready business plan, pitch deck and accelerator completion portfolio.",
    img: IMG.contactTeam,
    alt: "Entrepreneurs and founders collaborating in a bright office",
  },
];

export const COURSE_INCLUSIONS = [
  "Structured curriculum and practical learning.",
  "Instructor guidance and learning support.",
  "Individual or team-based projects.",
  "Continuous assessment and final project.",
  "Certificate of completion from Faidhaa Innovation Hub, subject to programme requirements.",
  "Accessible learning arrangements and reasonable support for learners with disabilities.",
];

export type CorporateArea = {
  number: string;
  title: string;
  items: string[];
};

export const CORPORATE_TRAINING_AREAS: CorporateArea[] = [
  {
    number: "01",
    title: "Artificial Intelligence & Intelligent Automation",
    items: [
      "Generative AI and prompt engineering.",
      "AI for productivity and organisational workflows.",
      "AI-powered research, writing and reporting.",
      "Machine learning awareness and practical applications.",
      "Business process automation.",
      "Responsible AI, governance and data privacy.",
      "AI tools for programme delivery and operations.",
    ],
  },
  {
    number: "02",
    title: "Software, Web & Application Development",
    items: [
      "Web development and programming.",
      "Mobile application development.",
      "Full-stack software engineering.",
      "API development and integrations.",
      "Database management.",
      "Software maintenance and deployment.",
      "Low-code and no-code application development.",
    ],
  },
  {
    number: "03",
    title: "Data Analytics, Big Data & Business Intelligence",
    items: [
      "Advanced Excel and data management.",
      "SQL and database administration.",
      "Power BI and interactive dashboards.",
      "Python for data analysis.",
      "Big data fundamentals.",
      "Data visualisation and reporting.",
      "Monitoring, Evaluation, Accountability and Learning (MEAL/MEL) data systems.",
      "Evidence-based decision-making.",
    ],
  },
  {
    number: "04",
    title: "Cybersecurity, Data Protection & Digital Safety",
    items: [
      "Cybersecurity awareness.",
      "Information security management.",
      "Data protection and privacy.",
      "Network and endpoint security.",
      "Phishing and social engineering prevention.",
      "Risk assessment and incident response.",
      "Secure digital collaboration.",
      "Cybersecurity policies and compliance awareness.",
    ],
  },
  {
    number: "05",
    title: "Project Management, Agile & Programme Delivery",
    items: [
      "Project management fundamentals.",
      "Agile, Scrum and Kanban.",
      "Programme and portfolio management.",
      "Project planning, budgeting and scheduling.",
      "Risk and stakeholder management.",
      "Digital project management tools.",
      "Monitoring, Evaluation and Learning.",
      "Results-based management and reporting.",
    ],
  },
  {
    number: "06",
    title: "Digital Transformation & Enterprise Technology",
    items: [
      "Digital transformation strategy.",
      "Business process optimisation.",
      "Enterprise systems and workflow automation.",
      "Cloud computing and digital infrastructure.",
      "Digital workplace productivity.",
      "Technology adoption and change management.",
      "IT governance and technology strategy.",
    ],
  },
  {
    number: "07",
    title: "Cloud Computing, DevOps & IT Infrastructure",
    items: [
      "Cloud platforms and infrastructure.",
      "AWS, Microsoft Azure and cloud fundamentals.",
      "Linux and server administration.",
      "DevOps and CI/CD workflows.",
      "Docker and containerisation.",
      "Infrastructure monitoring.",
      "Backup, recovery and business continuity.",
    ],
  },
  {
    number: "08",
    title: "Quality Assurance & Software Testing",
    items: [
      "Software quality management.",
      "Manual and automated testing.",
      "Test planning and documentation.",
      "API and application testing.",
      "User acceptance testing.",
      "Defect tracking and reporting.",
      "Quality assurance processes.",
    ],
  },
  {
    number: "09",
    title: "Multimedia, Photography & Digital Communications",
    items: [
      "Professional photography and cinematography.",
      "Graphic design and visual communication.",
      "Video editing and motion graphics.",
      "2D/3D animation.",
      "Digital storytelling and content production.",
      "Social media strategy and management.",
      "Multimedia communication for development.",
      "Digital campaign production and visual branding.",
    ],
  },
  {
    number: "10",
    title: "Robotics, IoT & Smart Automation",
    items: [
      "Robotics and automation fundamentals.",
      "Internet of Things (IoT).",
      "Sensors and embedded systems.",
      "Smart devices and connected systems.",
      "Industrial automation awareness.",
      "Practical prototyping and intelligent systems.",
    ],
  },
  {
    number: "11",
    title: "Business Analysis, Innovation & Entrepreneurship",
    items: [
      "Business process analysis.",
      "Requirements gathering and documentation.",
      "Innovation and design thinking.",
      "Business model development.",
      "Enterprise development.",
      "Digital entrepreneurship.",
      "Product development and market validation.",
      "Startup acceleration and growth strategy.",
    ],
  },
  {
    number: "12",
    title: "Digital Productivity & Workforce Development",
    items: [
      "Microsoft 365 and Google Workspace.",
      "Advanced digital literacy.",
      "Online collaboration and remote working.",
      "Digital records and document management.",
      "Digital research and knowledge management.",
      "Professional communication and digital workplace skills.",
    ],
  },
];

export const CUSTOM_TECH_SOLUTIONS = [
  {
    title: "Custom Software & Applications",
    desc: "Websites, mobile apps, portals and enterprise platforms.",
  },
  {
    title: "LMS & E-Learning Systems",
    desc: "Learning platforms, digital courses and training portals.",
  },
  {
    title: "Data & Management Systems",
    desc: "Data systems, dashboards, reporting and MEAL platforms.",
  },
  {
    title: "AI & Workflow Automation",
    desc: "Intelligent workflows, integrations and productivity solutions.",
  },
  {
    title: "Managed IT Services",
    desc: "IT support, infrastructure, cloud and maintenance.",
  },
  {
    title: "Multimedia & Digital Communication",
    desc: "Video, animation, branding and digital communication.",
  },
];

export const ENGAGEMENT_MODELS = [
  { programme: "Executive Technology Workshops", delivery: "1-3 days" },
  { programme: "Corporate Skills Bootcamps", delivery: "1-4 weeks" },
  { programme: "Workforce Upskilling", delivery: "1-3 months" },
  { programme: "Professional Development Programme", delivery: "3-6 months" },
  { programme: "Enterprise Digital Transformation", delivery: "6-12 months" },
  { programme: "Custom Technology Projects", delivery: "Based on scope" },
];
