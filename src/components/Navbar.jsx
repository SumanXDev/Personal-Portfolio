import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { synth } from "../hooks/audioEngine";

const SECTIONS = [
  { label: "Home", to: "/", hash: "#top" },
  { label: "About", to: "/", hash: "#about" },
  { label: "Work", to: "/", hash: "#work" },
  { label: "Skills", to: "/", hash: "#skills" },
  { label: "Experience", to: "/", hash: "#experience" },
  { label: "AI Lab", to: "/lab", hash: "" },
  { label: "Contact", to: "/", hash: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [music, setMusic] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  function toggleMusic() {
    if (music) synth.stop();
    else synth.start();
    setMusic(!music);
  }

  function go(hash) {
    setOpen(false);
    if (!hash) return;
    setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Suman Paul — home">
          <span className="brand-mark">◈</span>
          <span className="brand-text">SUMAN<b>.PAUL</b></span>
        </Link>

        <div className="topbar-right">
          <button
            className={`music-toggle ${music ? "on" : ""}`}
            onClick={toggleMusic}
            aria-pressed={music}
            aria-label={music ? "Turn sound off" : "Turn sound on"}
          >
            <span className="bars" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
            <span className="music-label">{music ? "SOUND ON" : "SOUND OFF"}</span>
          </button>

          <button
            className={`menu-btn ${open ? "open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="menu-lines" aria-hidden="true"><i /><i /></span>
            <em>{open ? "CLOSE" : "MENU"}</em>
          </button>
        </div>
      </header>

      {/* Side nav — the vertical menu from the reference video */}
      <nav className={`sidenav ${open ? "open" : ""}`} aria-label="Main navigation">
        <ul>
          {SECTIONS.map((s, i) => (
            <li key={s.label} style={{ transitionDelay: `${i * 55}ms` }}>
              <NavLink
                to={s.to + s.hash}
                onClick={(e) => {
                  if (s.hash && location.pathname === s.to) {
                    e.preventDefault();
                    go(s.hash);
                  }
                }}
              >
                <span className="nav-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="nav-label">{s.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="sidenav-foot">
          <p>AI/ML ENGINEER — WEST BENGAL, IN</p>
        </div>
      </nav>
      {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
    </>
  );
}
