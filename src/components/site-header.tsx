import { PROFILE } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="header-inner" aria-label="Main">
        <a href="#top" className="wordmark">Jonathan Phung</a>
        <div className="header-links">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </div>
        <div className="header-actions">
          <a className="button button-ghost" href={`mailto:${PROFILE.email}`}>Email</a>
          <a className="button button-solid" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </nav>
    </header>
  );
}
