import { Link } from "react-router-dom";
import { Suspense, lazy } from "react";
import Laptop from "../components/Laptop";
import ParticleField from "../components/ParticleField";
import GlitchText from "../components/GlitchText";
import useReveal from "../hooks/useReveal";
import { profile, stats, projects, skillGroups, experience } from "../data/content";

// 3D scene is heavy (three.js) — load it after first paint
const HeroScene = lazy(() => import("../components/HeroScene"));

export default function Home() {
  useReveal();

  return (
    <main id="top">
      {/* ================= HERO ================= */}
      <section className="hero">
        <Suspense fallback={<div className="hero-scene" aria-hidden="true" />}>
          <HeroScene />
        </Suspense>
        <div className="hero-grid wrap">
          {/* left: identity */}
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">// TRANSMISSION_001 · PORTFOLIO ONLINE</p>
            <h1 className="hero-name">
              <GlitchText text="SUMAN" as="span" className="hero-line" />
              <GlitchText text="PAUL" as="span" className="hero-line accent" interval={5200} />
            </h1>
            <p className="hero-role">
              <span className="role-chip">{profile.role}</span>
              <span className="role-sep">/</span>
              <span className="role-sub">Agentic AI · RAG · Vision · Speech</span>
            </p>
            <p className="hero-tagline">{profile.tagline}</p>
            <div className="hero-cta">
              <a className="btn primary" href="#work">VIEW WORK ↓</a>
              <Link className="btn ghost" to="/lab">ENTER AI LAB →</Link>
            </div>
          </div>

          {/* right: holographic portrait + device stack */}
          <div className="hero-stage">
            <div className="portrait-rig">
              <span className="portrait-ring r1" />
              <span className="portrait-ring r2" />
              <div className="portrait-frame">
                <img className="portrait-img" src="/portrait_natural.png" alt="Suman Paul, AI/ML Engineer" />
                <img className="portrait-scan" src="/portrait_duotone.png" alt="" aria-hidden="true" />
                <span className="portrait-line" />
                <span className="portrait-tag">◈ SUMAN.PAUL // ONLINE</span>
              </div>
            </div>
            <div className="laptop-wrap">
              <Laptop />
            </div>
          </div>
        </div>

        <div className="hero-stats wrap">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="scroll-hint" aria-hidden="true">
          <span>SCROLL</span>
          <i />
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="idx">01</span>
            <h2>Signal // About</h2>
            <span className="rule" />
          </div>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p className="about-lede">
                Machine learning is only interesting to me when it <em>ships</em>.
              </p>
              <p>{profile.summary}</p>
              <p>
                Right now I'm focused on agentic systems — LLMs that retrieve, plan and use tools —
                and this site is built to prove it: the <Link to="/lab" className="inline-link">AI Lab</Link> routes
                will host live RAG chat, an agent console, YOLO vision and a full speech loop, all running
                against my own models.
              </p>
              <a className="btn" href={profile.resumeUrl} download>DOWNLOAD RESUME ▾</a>
            </div>
            <aside className="about-terminal reveal" aria-label="Profile summary">
              <div className="term-bar"><i /><i /><i /><span>suman@portfolio: ~/whoami</span></div>
              <pre className="term-body">{`$ whoami
  name   : ${profile.name}
  role   : ${profile.role}
  exp    : ~2 years (production ML)
  base   : ${profile.location}
  focus  : [ "agentic-rag", "yolo-cv",
             "stt-tts", "llm-apps" ]
  status : open to opportunities ▮`}</pre>
            </aside>
          </div>
        </div>
      </section>

      {/* ================= WORK ================= */}
      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="idx">02</span>
            <h2>Payload // Selected Work</h2>
            <span className="rule" />
          </div>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <article className={`card project reveal accent-${p.accent}`} key={p.id} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="project-visual" aria-hidden="true">
                  <div className="holo-tile">
                    <span className="holo-id">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                </div>
                <div className="project-meta">
                  <span className="project-year">{p.year}</span>
                  <span className="project-status">{p.status}</span>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <ul className="project-tags">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <Link to={p.link} className="project-link">OPEN MODULE →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="section" id="skills">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="idx">03</span>
            <h2>Arsenal // Skills</h2>
            <span className="rule" />
          </div>
          <div className="skills-grid">
            {skillGroups.map((g, i) => (
              <div className="skill-group reveal" key={g.label} style={{ transitionDelay: `${i * 70}ms` }}>
                <h3 className="skill-label">{g.label}</h3>
                <ul className="skill-chips">
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="section" id="experience">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="idx">04</span>
            <h2>Log // Experience</h2>
            <span className="rule" />
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline-item reveal" key={e.period + e.role}>
                <div className="timeline-period">{e.period}</div>
                <div className="timeline-body">
                  <h3>{e.role}</h3>
                  <p className="timeline-org">{e.org}</p>
                  <ul>
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="section contact" id="contact">
        <ParticleField density={0.4} />
        <div className="wrap contact-inner">
          <p className="eyebrow reveal">// TRANSMISSION_END · OPEN CHANNEL</p>
          <h2 className="contact-title reveal">
            <GlitchText text="LET'S BUILD" as="span" className="contact-line" />
            <GlitchText text="SOMETHING SMART" as="span" className="contact-line accent" interval={5600} />
          </h2>
          <p className="contact-copy reveal">
            Open to AI/ML engineering roles, agentic-AI projects and interesting collaborations.
            The fastest way to reach me:
          </p>
          <div className="contact-actions reveal">
            <a className="btn primary" href={`mailto:${profile.email}`}>EMAIL ME →</a>
            <a className="btn" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a>
            <a className="btn ghost" href={profile.socials.github} target="_blank" rel="noreferrer">GITHUB</a>
          </div>
        </div>
      </section>
    </main>
  );
}
