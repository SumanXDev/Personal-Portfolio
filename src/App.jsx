import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BootLoader from "./components/BootLoader";
import Home from "./pages/Home";
import Lab from "./pages/Lab";
import LabModule from "./pages/LabModule";
import { profile } from "./data/content";

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <BrowserRouter>
      {!booted && <BootLoader onDone={() => setBooted(true)} />}
      <div className="crt-overlay" aria-hidden="true" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/lab/:moduleId" element={<LabModule />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name} — Built with React</span>
        <nav aria-label="Footer">
          <a href={profile.socials.github} target="_blank" rel="noreferrer">GITHUB</a>
          {" · "}
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a>
          {" · "}
          <a href={`mailto:${profile.email}`}>EMAIL</a>
        </nav>
        <span>SIGNAL // STABLE ▮</span>
      </footer>
    </BrowserRouter>
  );
}
