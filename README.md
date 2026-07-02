# Suman Paul — AI/ML Engineer Portfolio

Dark cyberpunk / glitch-art portfolio (React + Vite) with:

- **Cinematic 3D hero** (three.js) — a rotating particle "machine" core with real depth, fog, mouse parallax, and additive glow, modeled on the reference video
- **Your holographic portrait** — background-removed, color-graded to the teal/dark theme, with animated scan lines and a glitch-flicker duotone layer
- **Animated coding laptop** — a MacBook-style device whose screen types out live AI code (RAG + STT/TTS)
- **Audio-reactive visuals** — the 3D core breathes and pulses in sync with the music
- Procedural synth background music (generated in-browser with Web Audio, royalty-free, toggle in the top bar)
- RGB-split glitch typography, CRT scanlines, terminal boot intro
- Sections: About (with portrait), Selected Work, Skills, Experience, Contact
- **AI Lab** (`/lab`) — pre-built routes for your future RAG chat, agent console, YOLO vision, and STT/TTS voice loop
- Fully responsive, keyboard-accessible, respects `prefers-reduced-motion`, lazy-loaded 3D for fast first paint

---

## 1. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 2. Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # test the production build locally
```

## 3. Deploy

**Vercel (recommended, free):**
```bash
npm i -g vercel
vercel
```
`vercel.json` is already included so client-side routes like `/lab/rag` work.

**Netlify:** drag the `dist/` folder into https://app.netlify.com/drop, or connect the repo.
`public/_redirects` is already included for SPA routing.

**GitHub Pages:** set `base: "/<repo-name>/"` in `vite.config.js`, then deploy `dist/` with `gh-pages`.

---

## 4. Customize your content

Everything editable lives in **`src/data/content.js`**:

- `profile` — name, email, phone, resume link, GitHub/LinkedIn URLs *(replace the placeholders!)*
- `projects` — your work cards
- `skillGroups`, `experience` — skills and job history
- `labModules` — the AI Lab tiles and their routes

Drop your real **`resume.pdf`** into `public/` (delete `resume.pdf.txt`).

### Replacing your portrait

Three portrait images live in `public/`:
- `portrait_natural.png` — color-graded photo (used in hero + about)
- `portrait_duotone.png` — cyan glitch-scan overlay layer
- `portrait_glow.png` — soft glow mask

To use a new photo: remove its background (e.g. remove.bg or Photoshop), export a
transparent PNG, and save it as `portrait_natural.png`. For the glitch layer, make a
high-contrast cyan duotone of the same cutout and save as `portrait_duotone.png`.
Keep both the same dimensions so they line up.

---

## 5. Integrating your AI services (RAG, Agents, YOLO, STT/TTS)

Each Lab module (`/lab/rag`, `/lab/agent`, `/lab/vision`, `/lab/voice`) already renders
a working chat shell in `src/pages/LabModule.jsx`. To go live:

1. Stand up your backend (e.g. FastAPI):

```python
# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class Query(BaseModel):
    message: str

@app.post("/api/rag")
async def rag_chat(q: Query):
    # your retrieval + LLM pipeline here
    return {"reply": f"Answer grounded in your docs for: {q.message}"}
```

2. In `src/pages/LabModule.jsx`, replace `fakeReply()`:

```js
async function fakeReply(userText) {
  const res = await fetch("https://your-api.example.com/api/" + mod.id, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: userText }),
  });
  const data = await res.json();
  return data.reply;
}
```

3. Flip `live: true` for that module in `src/data/content.js` — the tile's
   status light on `/lab` turns cyan automatically.

For **vision (YOLO)** and **voice (STT/TTS)** you'll likely add file-upload /
microphone components — build them as new components and swap them into
`LabModule.jsx` behind `if (mod.id === "vision") ...`. The routing is already done.

---

## 6. Using your own music

The default soundtrack is generated live by `src/hooks/audioEngine.js` (no files, no
copyright issues). To use a real track instead:

1. Put `music.mp3` in `public/` — **make sure you have the rights to it**
   (royalty-free libraries: Pixabay Music, Free Music Archive, YouTube Audio Library).
2. In `audioEngine.js`, replace the synth with an `<audio>` element routed through
   the same `AnalyserNode` so the visuals stay music-synced:

```js
const el = new Audio("/music.mp3");
el.loop = true;
const src = this.ctx.createMediaElementSource(el);
src.connect(this.master);
el.play();
```

---

## Project structure

```
src/
├── data/content.js        ← EDIT THIS (all your info)
├── hooks/audioEngine.js   ← procedural music + analyser
├── hooks/useReveal.js     ← scroll animations
├── components/            ← Navbar, ParticleField, GlitchText, BootLoader
├── pages/
│   ├── Home.jsx            ← main portfolio page
│   ├── Lab.jsx             ← AI Lab hub
│   └── LabModule.jsx       ← plug your backends in here
└── styles/                 ← global.css + components.css
```
