import { useEffect, useRef, useState } from "react";

/** Text that periodically fires the RGB-split glitch (video signature). */
export default function GlitchText({ text, as: Tag = "span", className = "", interval = 3800 }) {
  const [active, setActive] = useState(false);
  const timer = useRef();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    function tick() {
      setActive(true);
      setTimeout(() => setActive(false), 450);
      timer.current = setTimeout(tick, interval + Math.random() * 2400);
    }
    timer.current = setTimeout(tick, 1200 + Math.random() * 1500);
    return () => clearTimeout(timer.current);
  }, [interval]);

  return (
    <Tag className={`glitch ${active ? "is-glitching" : ""} ${className}`} data-text={text}>
      {text}
    </Tag>
  );
}
