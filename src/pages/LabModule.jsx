import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import useReveal from "../hooks/useReveal";
import { labModules } from "../data/content";

/*
  LabModule — the future home of each interactive AI feature.
  It already renders a working chat shell; when your backend is
  ready, replace `fakeReply()` with a fetch/WebSocket call to
  your FastAPI (or any) service. See README → "Integrating
  your AI services" for a copy-paste example.
*/
export default function LabModule() {
  useReveal();
  const { moduleId } = useParams();
  const mod = labModules.find((m) => m.id === moduleId);

  const [messages, setMessages] = useState([
    {
      from: "system",
      text: mod
        ? `${mod.name} backend is not connected yet. This interface is live and waiting — plug your API into src/pages/LabModule.jsx.`
        : "Unknown module.",
    },
  ]);
  const [input, setInput] = useState("");

  if (!mod) {
    return (
      <main className="wrap section">
        <h1 className="lab-title">MODULE NOT FOUND</h1>
        <Link className="btn" to="/lab">← BACK TO LAB</Link>
      </main>
    );
  }

  // -------- replace this with your real backend call ---------
  async function fakeReply(userText) {
    return `[${mod.id.toUpperCase()} · offline] Received: "${userText}". Connect your ${mod.name} service to answer for real.`;
  }
  // ------------------------------------------------------------

  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { from: "you", text }]);
    const reply = await fakeReply(text);
    setMessages((m) => [...m, { from: "ai", text: reply }]);
  }

  return (
    <main className="lab-module-page">
      <section className="section">
        <div className="wrap">
          <Link className="lab-back" to="/lab">← AI LAB</Link>
          <div className="section-head">
            <span className="idx">{mod.signal}</span>
            <h2>{mod.name}</h2>
            <span className="rule" />
          </div>

          <div className="chat-shell card reveal visible">
            <div className="term-bar">
              <i /><i /><i />
              <span>{mod.route} — {mod.live ? "connected" : "awaiting backend"}</span>
            </div>
            <div className="chat-log" aria-live="polite">
              {messages.map((m, i) => (
                <div className={`chat-msg ${m.from}`} key={i}>
                  <span className="chat-from">{m.from === "you" ? "YOU" : m.from === "ai" ? "AGENT" : "SYS"}</span>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
            <form className="chat-input" onSubmit={send}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Message ${mod.name}…`}
                aria-label={`Message ${mod.name}`}
              />
              <button className="btn primary" type="submit">SEND</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
