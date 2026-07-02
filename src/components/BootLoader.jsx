import { useEffect, useState } from "react";

const LINES = [
  "> initializing neural core ............ OK",
  "> loading models [RAG, YOLO, STT/TTS] . OK",
  "> mounting agent runtime .............. OK",
  "> establishing uplink: SUMAN.PAUL ..... ONLINE",
];

/** Terminal boot intro shown once on first load. */
export default function BootLoader({ onDone }) {
  const [shown, setShown] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { onDone(); return; }
    let i = 0;
    const iv = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= LINES.length) {
        clearInterval(iv);
        setTimeout(() => setFade(true), 450);
        setTimeout(onDone, 1050);
      }
    }, 420);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div className={`boot ${fade ? "boot-out" : ""}`} role="status" aria-label="Loading">
      <div className="boot-inner">
        <div className="boot-mark">◈</div>
        {LINES.slice(0, shown).map((l) => (
          <p key={l} className="boot-line">{l}</p>
        ))}
        <span className="boot-caret" />
      </div>
    </div>
  );
}
