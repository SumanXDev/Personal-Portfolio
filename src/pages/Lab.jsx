import { Link } from "react-router-dom";
import ParticleField from "../components/ParticleField";
import GlitchText from "../components/GlitchText";
import useReveal from "../hooks/useReveal";
import { labModules } from "../data/content";

export default function Lab() {
  useReveal();

  return (
    <main className="lab">
      <section className="lab-hero">
        <ParticleField density={0.6} />
        <div className="wrap lab-hero-inner">
          <p className="eyebrow">// RESTRICTED SECTOR · EXPERIMENTS</p>
          <h1 className="lab-title">
            <GlitchText text="AI LAB" as="span" />
          </h1>
          <p className="lab-sub">
            Live, interactive AI systems — built and served by me, embedded as routes on this site.
            Modules light up as each backend goes live.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="lab-grid">
            {labModules.map((m, i) => (
              <Link
                to={m.route}
                className={`card lab-module reveal ${m.live ? "live" : "pending"}`}
                key={m.id}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="lab-module-top">
                  <span className="lab-signal">{m.signal}</span>
                  <span className={`lab-status ${m.live ? "on" : ""}`}>
                    <i /> {m.live ? "LIVE" : "INITIALIZING"}
                  </span>
                </div>
                <h2>{m.name}</h2>
                <p>{m.description}</p>
                <span className="lab-route">{m.route}</span>
              </Link>
            ))}
          </div>

          <div className="lab-note reveal">
            <p>
              <strong>For developers reading the source:</strong> each module above is a React route in{" "}
              <code>src/pages/LabModule.jsx</code>. Wiring in a real backend is a one-file change — see{" "}
              <code>README.md → "Integrating your AI services"</code>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
