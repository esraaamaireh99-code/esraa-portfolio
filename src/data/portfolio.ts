import type { Action, Experience, NavigationItem, Project, Service, SkillGroup } from "./types";

const resumeDownloadUrl = "/Esraa_Amaireh_CV.pdf";

const navigation: NavigationItem[] = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Services", href: "/#services" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const heroActions: Action[] = [
  { label: "View Resume", href: "/resume" },
  { label: "Download CV", href: resumeDownloadUrl, download: true, variant: "secondary" },
  { label: "Contact Me", href: "/#contact", variant: "ghost" },
];

const experience: Experience[] = [
  {
    company: "Nerdberry",
    location: "Amman, Jordan",
    position: "Full Stack Developer (PHP / Laravel)",
    period: "Apr 2026 - Present",
    highlights: [
      "Develop and maintain CMS-driven web applications using PHP and Laravel.",
      "Build and consume RESTful APIs and integrate frontend applications with backend services.",
      "Design and implement database structures, relationships, migrations, seeders, and Eloquent models.",
      "Develop dynamic content management features and admin dashboards.",
      "Work with Laravel routing, middleware, authentication, validation, and service architecture.",
      "Collaborate with frontend teams using Next.js and React for full-stack feature delivery.",
      "Implement SEO-friendly, scalable, and maintainable solutions for client websites.",
    ],
  },
  {
    company: "MZN Multi Zillion Nodes",
    location: "Amman, Jordan",
    position: "Full Stack Developer",
    period: "Apr 2024 - Apr 2026",
    highlights: [
      "Led the development of full-stack web and mobile applications across frontend, backend, and mobile layers.",
      "Built responsive and scalable frontend applications using React.js, Next.js, and Tailwind CSS.",
      "Developed backend services using Kotlin, Spring Boot, and Vert.x.",
      "Implemented RESTful APIs, event-driven architecture, and asynchronous processing.",
      "Integrated Mastercard, eFawateercom, Umniah, Whoop API, Fitbit API, and WhatsApp Business API.",
      "Designed and optimized databases using PostgreSQL, MySQL, SQL Server, ClickHouse, Redis, and ArcadeDB.",
      "Developed mobile applications using Flutter and native Android Kotlin.",
      "Participated in architecture decisions, code reviews, mentoring, deployment, and maintenance.",
    ],
  },
  {
    company: "Luminus Technical University College",
    location: "Amman, Jordan",
    position: "QA Intern",
    period: "May 2023 - Nov 2023",
    highlights: [
      "Performed manual and automated testing for web and mobile applications.",
      "Designed and executed test cases and reported bugs.",
      "Worked with Selenium WebDriver.",
      "Collaborated with development teams to ensure software quality.",
    ],
  },
];

const skills: SkillGroup[] = [
  { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "TypeScript"] },
  { category: "Backend", items: ["PHP", "Laravel", "Kotlin", "Spring Boot", "Vert.x", "Node.js"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "SQL Server", "ClickHouse", "Redis", "ArcadeDB"] },
  { category: "Mobile", items: ["Flutter", "Native Android Kotlin"] },
  { category: "Tools", items: ["Git", "GitHub", "REST APIs", "ERD Design", "Postman"] },
  { category: "Testing", items: ["Manual Testing", "Selenium WebDriver"] },
];

const projects: Project[] = [
  {
    slug: "cms-driven-web-platforms",
    title: "CMS-Driven Web Platforms",
    category: "Laravel / Next.js",
    overview:
      "Dynamic websites and admin dashboards with managed content, API integrations, database relationships, and SEO-friendly delivery.",
    responsibilities: [
      "Developed CMS-backed website and admin features with Laravel and PHP.",
      "Implemented models, migrations, seeders, validation, middleware, and API connections.",
      "Integrated reusable frontend sections with CMS content using React and Next.js.",
    ],
    stack: ["PHP", "Laravel", "Next.js", "React", "MySQL", "REST APIs"],
    keyFeatures: [
      "Editable content structures and admin workflows.",
      "Database relationships and validated application routes.",
      "Reusable CMS-backed frontend sections and API integrations.",
    ],
  },
  {
    slug: "payment-and-service-integrations",
    title: "Payment and Service Integrations",
    category: "Backend Systems",
    overview:
      "Production API integrations for payments, telecom services, health platforms, and business messaging workflows.",
    responsibilities: [
      "Built and maintained backend services and REST API integrations.",
      "Implemented asynchronous processing and supported database design and optimization.",
      "Contributed to architecture, code reviews, deployment, and maintenance.",
    ],
    stack: ["Kotlin", "Spring Boot", "Vert.x", "PostgreSQL", "Redis", "WhatsApp Business API"],
    keyFeatures: [
      "Integrated Mastercard, eFawateercom, Umniah, Whoop API, Fitbit API, and WhatsApp Business API.",
      "Developed RESTful services and asynchronous processing flows for reliable backend operations.",
      "Worked with database optimization and service maintenance across multiple storage engines.",
    ],
  },
  {
    slug: "cross-platform-mobile-applications",
    title: "Cross-Platform Mobile Applications",
    category: "Mobile Development",
    overview:
      "Mobile app features across Flutter and native Android Kotlin connected to scalable backend services and third-party APIs.",
    responsibilities: [
      "Developed mobile application features across Flutter and native Android Kotlin.",
      "Connected applications to REST APIs and backend services.",
      "Collaborated on testing, architecture, deployment, and maintenance.",
    ],
    stack: ["Flutter", "Android Kotlin", "REST APIs", "Spring Boot", "Postman"],
    keyFeatures: [
      "Developed mobile interfaces and service integrations for full-stack product features.",
      "Connected apps to REST APIs and backend systems with practical testing workflows.",
      "Collaborated across architecture, deployment, maintenance, and code review activities.",
    ],
  },
];

const services: Service[] = [
  {
    name: "PHP Website Development",
    description: "Build and extend maintainable PHP websites around your business needs.",
    technologies: ["PHP", "MySQL", "REST APIs"],
  },
  {
    name: "Drupal Development & Maintenance",
    description: "Implement Drupal site updates, content features, maintenance, and issue fixes.",
    technologies: ["Drupal", "PHP", "HTML", "CSS"],
  },
  {
    name: "Laravel Development",
    description: "Create or improve Laravel applications, admin features, and backend APIs.",
    technologies: ["Laravel", "PHP", "Eloquent", "MySQL"],
  },
  {
    name: "Website Bug Fixes",
    description: "Investigate website issues and deliver focused fixes across the stack.",
    technologies: ["PHP", "Laravel", "JavaScript", "Browser DevTools"],
  },
  {
    name: "Website QA & Testing",
    description: "Check user journeys, responsive behavior, and interface details; document defects clearly.",
    technologies: ["Functional Testing", "UI/UX Testing", "Selenium", "Postman"],
  },
  {
    name: "Responsive Website Implementation",
    description: "Build responsive pages that work across common screen sizes and devices.",
    technologies: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
];

export const portfolio = {
  person: {
    name: "Esraa Amaireh",
    title: "PHP & Drupal Developer | Full-Stack Developer | Website QA",
    specialties: [
      "PHP",
      "Drupal",
      "Laravel",
      "React",
      "Next.js",
      "Kotlin",
      "Spring Boot",
      "Node.js",
      "Database Design",
      "API Integration",
    ],
  },
  contact: {
    email: "esraa.amaireh99@gmail.com",
    linkedin: "https://www.linkedin.com/in/esraa-amaireh-a2835823b",
    github: "https://github.com/esraa-amaireh",
  },
  contactItems: [
    { label: "Email", value: "esraa.amaireh99@gmail.com", href: "mailto:esraa.amaireh99@gmail.com" },
    { label: "LinkedIn", value: "Esraa Amaireh", href: "https://www.linkedin.com/in/esraa-amaireh-a2835823b", external: true },
  ],
  socialItems: [
    { label: "GitHub", value: "GitHub", href: "https://github.com/esraa-amaireh", external: true },
    { label: "LinkedIn", value: "LinkedIn", href: "https://www.linkedin.com/in/esraa-amaireh-a2835823b", external: true },
    { label: "Email", value: "Email", href: "mailto:esraa.amaireh99@gmail.com" },
  ],
  navigation,
  hero: {
    headline: "PHP & Drupal Developer | Full-Stack Developer | Website QA",
    subheadline:
      "I help clients build and maintain PHP, Drupal, and Laravel websites, fix bugs, improve responsive layouts, test functional and UI/UX flows, and integrate REST APIs.",
    actions: heroActions,
  },
  about:
    "I am a detail-oriented Full Stack Developer with 2+ years of professional experience building web and mobile applications, supported by earlier QA internship experience. My work includes PHP and Laravel development, responsive interfaces, backend services, REST API integrations, and hands-on testing. I also bring experience with React, Next.js, Kotlin, Spring Boot, Vert.x, and database design.",
  stats: [
    { label: "Experience", value: "2+ years" },
    { label: "Focus", value: "Full stack" },
    { label: "Location", value: "Amman" },
    { label: "Delivery", value: "Web + mobile" },
  ],
  experience,
  services,
  skills,
  projects,
  education: {
    school: "Yarmouk University",
    degree: "Bachelor of Biomedical Informatics Engineering",
    period: "Sep 2017 - Jan 2022",
  },
  certifications: ["Complete SQL Course", "Selenium WebDriver", "Postman", "Manual Testing"],
  resume: {
    downloadUrl: resumeDownloadUrl,
  },
};
