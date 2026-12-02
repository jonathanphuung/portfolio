import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { ProjectGallery } from "@/components/project-gallery";
import { ShipLabel } from "@/components/ship-label";
import { SiteHeader } from "@/components/site-header";
import { EXPERIENCE, FEATURED_PROJECTS, OTHER_PROJECTS, PROFILE, SKILLS } from "@/data/portfolio";

const external = { target: "_blank", rel: "noreferrer" } as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section id="top" className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">{PROFILE.role} · CS at SFSU, graduating {PROFILE.graduation}</p>
            <h1>Jonathan<br />Phung</h1>
            <p className="hero-intro">{PROFILE.intro}</p>
            <div className="hero-actions">
              <a className="button button-solid button-lg" href={PROFILE.resume} {...external}>View resume</a>
              <a className="button button-ghost button-lg" href={`mailto:${PROFILE.email}`}>Email me</a>
              <a className="icon-link" href={PROFILE.github} aria-label="GitHub" {...external}><FiGithub /></a>
              <a className="icon-link" href={PROFILE.linkedin} aria-label="LinkedIn" {...external}><FiLinkedin /></a>
            </div>
          </div>
          <ShipLabel />
        </section>

        <section id="work" className="section shell" aria-labelledby="work-title">
          <header className="section-head">
            <h2 id="work-title">Selected work</h2>
            <p>Three projects, each with what it does, what I built, and where to see it.</p>
          </header>

          <div className="cases">
            {FEATURED_PROJECTS.map((project, index) => (
              <article key={project.slug} className="case" aria-labelledby={`${project.slug}-title`}>
                <ProjectGallery images={project.images} title={project.title} priority={index === 0} />
                <div className="case-body">
                  <p className="meta">{project.kind} · {project.date}</p>
                  <h3 id={`${project.slug}-title`}>{project.title}</h3>
                  <p className="case-summary">{project.summary}</p>
                  <p className="case-result"><strong>Result</strong>{project.result}</p>
                  <ul className="case-highlights">
                    {project.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <ul className="tags" aria-label="Tech stack">
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="case-links">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} {...external}>
                        {link.label} <FiArrowUpRight aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="also">
            <h3 className="also-title">Also built</h3>
            <ul>
              {OTHER_PROJECTS.map((project) => (
                <li key={project.title}>
                  <p className="meta">{project.date}</p>
                  <h4>{project.title}</h4>
                  <p>{project.summary}</p>
                  <ul className="tags" aria-label="Tech stack">
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.links.length > 0 && (
                    <div className="case-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} {...external}>
                          {link.label} <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="section shell" aria-labelledby="experience-title">
          <header className="section-head">
            <h2 id="experience-title">Experience</h2>
          </header>
          <ol className="timeline">
            {EXPERIENCE.map((item) => (
              <li key={item.organization}>
                <p className="meta">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.organization} · {item.place}</p>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="section shell" aria-labelledby="skills-title">
          <header className="section-head">
            <h2 id="skills-title">Skills</h2>
          </header>
          <dl className="skills">
            {SKILLS.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>
                  <ul className="tags">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <footer id="contact" className="shell" aria-labelledby="contact-title">
          <div className="contact">
            <h2 id="contact-title">Hiring for a software engineering internship?</h2>
            <a className="contact-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <div className="contact-links">
              <a href={PROFILE.resume} {...external}>Resume <FiArrowUpRight aria-hidden="true" /></a>
              <a href={PROFILE.linkedin} {...external}>LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
              <a href={PROFILE.github} {...external}>GitHub <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
