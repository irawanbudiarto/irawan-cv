import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CommandMenu } from "@/components/command-menu";
import { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { RESUME_DATA, ALL_SKILLS } from "@/data/resume-data";
import { ProjectCard } from "@/components/project-card";
import { PortfolioGallery } from "@/components/portfolio-gallery";

// Set personalWebsiteUrl in resume-data once the domain is final.
const SITE_URL: string = RESUME_DATA.personalWebsiteUrl;

export const metadata: Metadata = {
  ...(SITE_URL
    ? { metadataBase: new URL(SITE_URL), alternates: { canonical: "/" } }
    : {}),
  title: `${RESUME_DATA.name} | ${RESUME_DATA.about}`,
  description: RESUME_DATA.summary,
  keywords: ALL_SKILLS as unknown as string[],
  authors: [{ name: RESUME_DATA.name, ...(SITE_URL ? { url: SITE_URL } : {}) }],
  openGraph: {
    type: "profile",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    title: `${RESUME_DATA.name} | ${RESUME_DATA.about}`,
    description: RESUME_DATA.summary,
    images: [RESUME_DATA.avatarUrl],
  },
};

const displayUrl = (url: string) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: RESUME_DATA.name,
  jobTitle: RESUME_DATA.about,
  description: RESUME_DATA.summary,
  email: `mailto:${RESUME_DATA.contact.email}`,
  ...(SITE_URL ? { url: SITE_URL } : {}),
  image: RESUME_DATA.avatarUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "ID",
  },
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
  knowsAbout: ALL_SKILLS,
  knowsLanguage: RESUME_DATA.languages.map((language) => language.name),
  alumniOf: RESUME_DATA.education.map((education) => ({
    "@type": "CollegeOrUniversity",
    name: education.school,
  })),
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-foreground/80 pb-1 text-sm font-bold uppercase tracking-wider print:text-[11pt]">
      {children}
    </h2>
  );
}

const featuredProjects = RESUME_DATA.projects.filter((p) => p.featured);
const otherProjects = RESUME_DATA.projects.filter((p) => !p.featured);

export default function Page() {
  const contactLinks = [
    {
      label: "Email",
      value: RESUME_DATA.contact.email,
      href: `mailto:${RESUME_DATA.contact.email}`,
    },
    ...(SITE_URL
      ? [{ label: "Portfolio", value: displayUrl(SITE_URL), href: SITE_URL }]
      : []),
    ...RESUME_DATA.contact.social.map((social) => ({
      label: social.name,
      value: displayUrl(social.url),
      href: social.url,
    })),
  ];

  return (
    <main className="container relative mx-auto scroll-my-12 overflow-auto p-4 print:p-0 md:p-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto w-full max-w-3xl space-y-7 bg-white text-[15px] leading-relaxed print:max-w-none print:space-y-4 print:text-[10pt] print:leading-snug">
        <header className="flex items-start justify-between gap-6">
          <div className="flex-1 space-y-1.5">
            <h1 className="text-3xl font-bold tracking-tight print:text-[20pt]">
              {RESUME_DATA.name}
            </h1>
            <p className="text-base font-semibold text-foreground/80 print:text-[11pt]">
              {RESUME_DATA.headline}
            </p>
            <p className="text-sm text-muted-foreground print:text-[10pt] print:text-foreground">
              {RESUME_DATA.location} | {RESUME_DATA.relocation}
            </p>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-sm print:text-[9.5pt]">
              {contactLinks.map((item) => (
                <li key={item.label}>
                  <span className="text-muted-foreground print:text-foreground">
                    {item.label}:{" "}
                  </span>
                  <a
                    className="underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-foreground"
                    href={item.href}
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Avatar className="size-24 shrink-0 print:hidden">
            <AvatarImage alt={RESUME_DATA.name} src={RESUME_DATA.avatarUrl} />
            <AvatarFallback>{RESUME_DATA.initials}</AvatarFallback>
          </Avatar>
        </header>

        <ul className="grid grid-cols-1 gap-3 print:hidden sm:grid-cols-3">
          {RESUME_DATA.highlights.map((item) => (
            <li
              key={item.value}
              className="rounded-lg border border-border bg-secondary/40 px-4 py-3"
            >
              <p className="text-lg font-bold leading-tight">{item.value}</p>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </li>
          ))}
        </ul>

        <Section>
          <SectionHeading>Summary</SectionHeading>
          <p className="text-pretty text-foreground/90">
            {RESUME_DATA.summary}
          </p>
        </Section>

        <Section>
          <SectionHeading>Skills</SectionHeading>
          <ul className="space-y-1.5 print:space-y-0.5">
            {RESUME_DATA.skillGroups.map((group) => (
              <li key={group.category}>
                <span className="font-semibold">{group.category}: </span>
                <span className="text-foreground/90">
                  {group.items.join(", ")}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section className="gap-y-5 print:gap-y-3">
          <SectionHeading>Experience</SectionHeading>
          {RESUME_DATA.work.map((work) => (
            <div key={work.company} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold">
                  {work.title} -{" "}
                  {work.link ? (
                    <a className="hover:underline" href={work.link}>
                      {work.company}
                    </a>
                  ) : (
                    work.company
                  )}
                  {work.badges.length > 0 ? `, ${work.badges.join(", ")}` : ""}
                </h3>
                <p className="text-sm tabular-nums text-muted-foreground print:text-[10pt] print:italic print:text-foreground">
                  {work.start} - {work.end ?? "Present"}
                </p>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-foreground/90 print:mt-1 print:space-y-0.5">
                {work.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section className="gap-y-4">
          <SectionHeading>Selected Projects</SectionHeading>
          <div className="space-y-3 print:hidden">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {otherProjects.map((project) => (
                <li key={project.title}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Also built:{" "}
              </span>
              {RESUME_DATA.otherApps.join(", ")}.
            </p>
          </div>
          <div className="hidden space-y-2 print:block">
            {RESUME_DATA.projects.map((project) => (
              <div key={project.title} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">
                    {project.title} - {project.category} ({project.role})
                  </h3>
                  <p className="italic">{project.period}</p>
                </div>
                <p>
                  {project.description} Tech: {project.techStack.join(", ")}.
                  {project.links
                    .filter((link) => link.label.includes("."))
                    .map((link) => ` ${link.label}`)
                    .join(",")}
                </p>
              </div>
            ))}
            <p>
              <span className="font-semibold">Also built: </span>
              {RESUME_DATA.otherApps.join(", ")}.
            </p>
          </div>
        </Section>

        <Section>
          <SectionHeading>Education</SectionHeading>
          {RESUME_DATA.education.map((education) => (
            <div
              key={education.school}
              className="flex flex-wrap items-baseline justify-between gap-x-4"
            >
              <h3 className="font-semibold">
                {education.degree} - {education.school}
              </h3>
              <p className="text-sm tabular-nums text-muted-foreground print:text-[10pt] print:italic print:text-foreground">
                {education.start} - {education.end}
              </p>
            </div>
          ))}
        </Section>

        <Section>
          <SectionHeading>Languages</SectionHeading>
          <p className="text-foreground/90">
            {RESUME_DATA.languages
              .map((language) => `${language.name} (${language.level})`)
              .join(", ")}
          </p>
        </Section>

        <Section className="print:hidden">
          <SectionHeading>Portfolio</SectionHeading>
          <PortfolioGallery items={RESUME_DATA.portfolio} />
        </Section>
      </article>

      <CommandMenu
        links={[
          ...(SITE_URL ? [{ url: SITE_URL, title: "Portfolio" }] : []),
          ...RESUME_DATA.contact.social.map((socialMediaLink) => ({
            url: socialMediaLink.url,
            title: socialMediaLink.name,
          })),
        ]}
      />
    </main>
  );
}
