import { useEffect, useState } from "react";

/*
  Laptop — a CSS/SVG MacBook-style device (like the one in the video)
  with a glowing screen that types out live code. Reinforces "I'm a
  coder" and gives the hero the physical device the reference has.
*/
const CODE = [
  { t: "class", w: " AgentRAG", p: ":" },
  { t: "def", w: " retrieve", p: "(self, q):" },
  { t: "", w: "    docs = self.vector_db.", f: "search", p: "(q)" },
  { t: "", w: "    ctx = self.", f: "rerank", p: "(docs)" },
  { t: "return", w: " self.llm.", f: "answer", p: "(q, ctx)" },
  { t: "", w: "", p: "" },
  { t: "def", w: " speak", p: "(self, text):" },
  { t: "", w: "    audio = tts.", f: "synth", p: "(text)" },
  { t: "return", w: " stream", p: "(audio)  # STT/TTS" },
];

export default function Laptop() {
  const [lines, setLines] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setLines(CODE.length); return; }
    let i = 0;
    const iv = setInterval(() => {
      i = (i + 1) % (CODE.length + 4);
      setLines(i);
    }, 520);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="laptop" aria-hidden="true">
      <div className="laptop-screen">
        <div className="screen-glow" />
        <div className="screen-content">
          <div className="code-bar">
            <span className="cb-dot r" /><span className="cb-dot y" /><span className="cb-dot g" />
            <span className="cb-file">agent.py — suman@ml</span>
          </div>
          <pre className="code-body">
            {CODE.slice(0, lines).map((l, i) => (
              <div className="code-line" key={i}>
                <span className="ln">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {l.t && <span className="kw">{l.t}</span>}
                  <span className="tx">{l.w}</span>
                  {l.f && <span className="fn">{l.f}</span>}
                  <span className="pn">{l.p}</span>
                </span>
              </div>
            ))}
            <span className="code-caret" />
          </pre>
        </div>
      </div>
      <div className="laptop-base">
        <div className="laptop-notch" />
      </div>
      <div className="laptop-reflect" />
    </div>
  );
}
