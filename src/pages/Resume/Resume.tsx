import { ReactNode } from "react";
import {
  Award,
  Briefcase,
  Download,
  Globe,
  Mail,
  MapPin,
  Phone,
  Tool,
  Box,
} from "react-feather";

/* ------------------------------------------------------------------ */
/*  Resume data (source: public/assets/documents/Resume ATS 291126.pdf) */
/* ------------------------------------------------------------------ */

const RESUME_PDF = "/assets/documents/Resume ATS 291126.pdf";
const RESUME_DOWNLOAD_NAME = "Ahmad-Chabayta-Resume.pdf";

const profile = {
  name: "Ahmad Chabayta",
  role: "Design Engineer",
  photo: "/assets/images/personal/PROFILE-PIC-2.png",
  location: "Milan, Italy",
  phone: "+39 351 764 6572",
  phoneHref: "tel:+393517646572",
  email: "ahmadchabayta97@gmail.com",
  website: "https://ahmad-chabayta-portfolio.vercel.app/",
};

type Bullet = string | { text: string; sub: string[] };

type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: Bullet[];
};

const experience: Experience[] = [
  {
    role: "Design Engineer",
    company: "SEKO S.p.A.",
    location: "Milan, Italy",
    period: "November 2023 – Present",
    bullets: [
      {
        text: "Managed the company's Triplex Plunger Pump product line",
        sub: [
          "Developed and optimized components to improve product reliability, manufacturability and ease of assembly.",
          "Designed components and assemblies to meet performance requirements, customer specifications and applicable industry standards using PTC Creo Parametric.",
          "Performed feasibility studies and hydraulic/mechanical performance calculations for different pump configurations and product variations.",
          "Conducted FEA simulation to assess component structural integrity from mechanical loads.",
          "Produced detailed manufacturing drawings.",
          "Managed the complete technical documentation, including performance curves, cross-sectional drawings and assembly documentation.",
        ],
      },
      "Managed 3D files and product data on Windchill (PDM) and Bills of Materials on SAP.",
      "Evaluated suppliers' technical proposals and drawings to ensure compliance with engineering requirements.",
      "Created rendered images and technical videos for internal training and marketing purposes.",
    ],
  },
  {
    role: "R&D Engineer",
    company: "Airbliss +",
    location: "Eindhoven, Netherlands",
    period: "January – October 2023",
    bullets: [
      "Designed the front cover of a high-tech mining mask to block debris & dust.",
      "Created cover concepts and evaluated them based on airflow resistance and their suitability for injection molding.",
      "Enhanced the existing neck strap design to improve weight distribution across the head and neck.",
    ],
  },
  {
    role: "Design Engineer",
    company: "BiomimX",
    location: "Milan, Italy",
    period: "February – December 2022",
    bullets: [
      "Designed a multiwell plate that mechanically stimulates and cultures 3D cell microtissues for drug research, with focus on reducing product parts, set-up time and assembly.",
      "Gathered user needs and requirements through questionnaires.",
      "Performed analysis such as CFD and FEA to ensure correct mechanical stimulation that mimics organ behavior.",
    ],
  },
];

const project = {
  title: "Kindergarten Toy Sanitizing Device",
  bullets: [
    "Compiled a technical, manufacturing and materials report.",
    "Calculated UVC light intensity, number of LEDs required, heat dissipation and mechanical power transmission.",
    "Performed structural analysis using FEA.",
    "Created a detailed 3D model of the complete assembly.",
    "Drafted technical drawings of each part along with renders for visual display.",
  ],
};

const education = [
  {
    degree: "Master of Science in Design and Engineering",
    school: "Politecnico di Milano",
    period: "2021 – 2023",
    grade: "Final grade 107/110",
    thesis:
      "Design of an Organ-on-Chip multiwell plate to culture cell microtissues and provide mechanical stimuli",
  },
  {
    degree: "Bachelor of Science in Mechanical Engineering (BSME)",
    school: "New York Institute of Technology",
    period: "2016 – 2020",
    grade: "GPA 3.49/4",
    thesis:
      "Influence of wrap angles and angles of twist on the performance of the centrifugal pump",
  },
];

const skills = [
  {
    group: "Engineering design & simulation",
    items: ["CREO", "SolidWorks", "Fusion 360", "Inventor", "ANSYS", "Abaqus", "MATLAB"],
  },
  {
    group: "Design software",
    items: ["Blender", "KeyShot", "Photoshop", "Illustrator"],
  },
  {
    group: "Design skills",
    items: ["Physical prototyping", "Rendering", "Usability testing", "3D modeling"],
  },
];

const languages = [
  { name: "English", level: "Fluent – Advanced", value: 90 },
  { name: "Italian", level: "Intermediate – B1", value: 50 },
  { name: "Arabic", level: "Native speaker", value: 100 },
];

/* ------------------------------------------------------------------ */
/*  UI pieces                                                          */
/* ------------------------------------------------------------------ */

const shadow = "text-shadow-[0px_1px_5px_rgb(0,0,0)]";
const panel =
  "rounded-lg bg-black/60 border border-white/10 backdrop-blur-sm shadow-[0px_0px_20px_4px_rgb(0,0,0)]";

const Section = ({
  title,
  icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  delay?: number;
}) => (
  <section
    className={`${panel} p-4 sm:p-6 animate-eng-fade-up`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <h2
      className={`flex items-center gap-3 text-lg sm:text-2xl uppercase font-bold text-primary mb-4 sm:mb-5 ${shadow}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/60 bg-primary/10">
        {icon}
      </span>
      {title}
    </h2>
    {children}
  </section>
);

const BulletList = ({ items }: { items: Bullet[] }) => (
  <ul className="space-y-2 text-white/85 leading-relaxed">
    {items.map((b, i) =>
      typeof b === "string" ? (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{b}</span>
        </li>
      ) : (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <div>
            <span className="text-white">{b.text}</span>
            <ol className="mt-2 space-y-1.5 border-l border-white/15 pl-4">
              {b.sub.map((s, j) => (
                <li key={j} className="flex gap-3 text-white/75">
                  <span className="shrink-0 tabular-nums text-primary/80">
                    {String(j + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </li>
      )
    )}
  </ul>
);

const DownloadButton = ({ className = "" }: { className?: string }) => (
  <a
    href={RESUME_PDF}
    download={RESUME_DOWNLOAD_NAME}
    className={
      "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold uppercase text-black shadow-[0_0_14px_rgba(var(--primary-rgb),0.6)] hover:shadow-[0_0_24px_rgba(var(--primary-rgb),0.9)] hover:-translate-y-0.5 transition-all duration-300 " +
      className
    }
  >
    <Download size={18} />
    Download Resume
  </a>
);

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Resume() {
  const contacts = [
    { icon: <MapPin size={16} />, label: profile.location },
    { icon: <Phone size={16} />, label: profile.phone, href: profile.phoneHref },
    { icon: <Mail size={16} />, label: profile.email, href: `mailto:${profile.email}` },
    {
      icon: <Globe size={16} />,
      label: profile.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
      href: profile.website,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* ---------------- Header ---------------- */}
      <header
        className={`${panel} flex flex-col md:flex-row items-center gap-4 sm:gap-6 p-4 sm:p-6 animate-eng-fade-up`}
      >
        <img
          src={profile.photo}
          alt={profile.name}
          className="h-28 w-28 sm:h-36 sm:w-36 shrink-0 rounded-full object-cover shadow-[0_0_20px_rgba(var(--primary-rgb),0.35)]"
        />
        <div className="flex-1 min-w-0 text-center md:text-left">
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${shadow}`}>
            {profile.name}
          </h1>
          <p className={`mt-1 text-base sm:text-xl uppercase tracking-[0.2em] text-primary ${shadow}`}>
            {profile.role}
          </p>
          <ul className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-white/80">
            {contacts.map((c) => (
              <li key={c.label} className="flex items-center gap-2 min-w-0">
                <span className="text-primary">{c.icon}</span>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="break-all hover:text-primary transition-colors"
                  >
                    {c.label}
                  </a>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <DownloadButton className="shrink-0" />
      </header>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        {/* ---------------- Main column ---------------- */}
        <div className="space-y-6 lg:col-span-2">
          <Section title="Professional Experience" icon={<Briefcase size={18} />} delay={80}>
            <ol className="relative space-y-8 border-l border-primary/40 pl-5 sm:pl-6">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span className="absolute -left-[27px] sm:-left-[31px] top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary-rgb),0.9)]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className={`text-lg sm:text-xl text-white ${shadow}`}>
                      <span className="font-bold">{job.role}</span>
                      <span className="text-white/60"> · {job.company}</span>
                    </h3>
                    <p className="text-sm text-primary/90 tabular-nums">{job.period}</p>
                  </div>
                  <p className="mb-3 flex items-center gap-1.5 text-sm text-white/55">
                    <MapPin size={13} /> {job.location}
                  </p>
                  <BulletList items={job.bullets} />
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Product Development Project" icon={<Box size={18} />} delay={160}>
            <h3 className={`mb-3 text-xl font-bold text-white ${shadow}`}>{project.title}</h3>
            <BulletList items={project.bullets} />
          </Section>
        </div>

        {/* ---------------- Side column ---------------- */}
        <div className="space-y-6">
          <Section title="Education" icon={<Award size={18} />} delay={120}>
            <ul className="space-y-6">
              {education.map((ed) => (
                <li key={ed.degree}>
                  <p className="text-sm text-primary/90 tabular-nums">{ed.period}</p>
                  <h3 className="mt-1 font-bold text-white">{ed.degree}</h3>
                  <p className="text-white/70">{ed.school}</p>
                  <span className="mt-2 inline-block rounded-full border border-primary/50 bg-primary/10 px-3 py-0.5 text-sm text-primary">
                    {ed.grade}
                  </span>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">
                    <span className="text-white/85">Thesis: </span>
                    {ed.thesis}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Technical Skills" icon={<Tool size={18} />} delay={200}>
            <div className="space-y-5">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="mb-2 text-sm uppercase tracking-wider text-white/60">
                    {s.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/15 bg-white/5 px-3 py-1 text-sm text-white hover:border-primary hover:text-primary transition-colors duration-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Languages" icon={<Globe size={18} />} delay={240}>
            <ul className="space-y-4">
              {languages.map((l) => (
                <li key={l.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-bold text-white">{l.name}</span>
                    <span className="text-white/60">{l.level}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary-rgb),0.7)]"
                      style={{ width: `${l.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <DownloadButton />
      </div>
    </div>
  );
}
