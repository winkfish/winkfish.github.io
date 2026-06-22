import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { highlights, profile, projects, skillGroups, type ContactLink } from "./data/portfolio";

const contactIcons: Record<ContactLink["kind"], typeof Github> = {
  github: Github,
  email: Mail,
  linkedin: Linkedin,
};

function App() {
  return (
    <main className="site-shell">
      <Navigation />
      <Hero />
      <Projects />
      <Skills />
      <Highlights />
      <Contact />
    </main>
  );
}

function Navigation() {
  return (
    <header className="nav-wrap" aria-label="Primary navigation">
      <a className="brand" href="#top" aria-label="Go to top">
        <span className="brand-mark">SK</span>
        <span>{profile.name}</span>
      </a>
      <nav className="nav-links">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-band" id="top">
      <div className="hero-copy">
        <p className="eyebrow">
          <MapPin size={16} aria-hidden="true" />
          {profile.location}
        </p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.roleKo}</p>
        <p className="hero-role muted">{profile.roleEn}</p>
        <p className="hero-summary">{profile.summaryKo}</p>
        <p className="hero-summary en">{profile.summaryEn}</p>
        <div className="hero-actions" aria-label="Contact links">
          {profile.contacts.slice(0, 3).map((link) => {
            const Icon = contactIcons[link.kind];
            return (
              <a className="button-link" href={link.href} key={link.label}>
                <Icon size={18} aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
      <div className="hero-visual" aria-label="Portfolio preview">
        <img src="/portfolio-preview.png" alt="Static portfolio preview with project cards" />
        <div className="status-strip">
          <Sparkles size={16} aria-hidden="true" />
          <span>{profile.availability}</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="content-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">
          <BriefcaseBusiness size={16} aria-hidden="true" />
          Selected Work
        </p>
        <h2>Projects / 프로젝트</h2>
        <p>
          실제 프로젝트로 교체하기 쉬운 샘플 카드입니다. 기술 선택, 문제 정의, 결과를 함께 보여주는 구조입니다.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div>
              <p className="project-metric">{project.metrics}</p>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
            </div>
            <p>{project.descriptionKo}</p>
            <p className="en">{project.descriptionEn}</p>
            <div className="tag-list" aria-label={`${project.title} technologies`}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-links">
              {project.links.map((link) => (
                <a href={link.href} key={link.label}>
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="content-section split-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">
          <Code2 size={16} aria-hidden="true" />
          Capabilities
        </p>
        <h2>Skills / 기술 스택</h2>
        <p>
          정적 포트폴리오에서도 방문자가 빠르게 판단할 수 있도록 실무 역량을 범주별로 묶었습니다.
        </p>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tag-list">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="content-section">
      <div className="section-heading compact">
        <p className="eyebrow">Working Style</p>
        <h2>Highlights / 강점</h2>
      </div>
      <div className="highlight-list">
        {highlights.map((item, index) => (
          <article className="highlight-item" key={item.titleEn}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{item.titleKo}</h3>
              <p className="highlight-en">{item.titleEn}</p>
              <p>{item.detailKo}</p>
              <p className="en">{item.detailEn}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>함께 만들 수 있는 일을 이야기해요.</h2>
        <p>
          샘플 링크를 실제 GitHub, 이메일, LinkedIn 경로로 바꾸면 바로 사용할 수 있습니다.
        </p>
      </div>
      <div className="contact-links">
        {profile.contacts.map((link) => {
          const Icon = contactIcons[link.kind];
          return (
            <a className="button-link strong" href={link.href} key={link.label}>
              <Icon size={18} aria-hidden="true" />
              <span>{link.label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default App;
