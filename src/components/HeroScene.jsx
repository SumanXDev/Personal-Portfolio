import { useEffect, useRef } from "react";
import * as THREE from "three";
import { synth } from "../hooks/audioEngine";

/*
  HeroScene — the cinematic centerpiece, modeled on the reference
  video: a suspended 3D "particle machine" core that slowly rotates,
  breathes, drifts, and reacts to the mouse and the music. Built with
  three.js so it has real depth (parallax, fog, bloom-like additive
  glow) instead of a flat 2D field.

  Layers:
    · vortex   — thousands of points spiraling around a central axis
    · core     — a dense glowing nucleus
    · dust     — slow ambient far-field particles (depth)
    · rig      — faint vertical "cables" suspending the machine
*/
export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050708, 0.055);

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // ---- circular sprite texture for soft round points ----
    const makeDot = (inner) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, inner);
      grad.addColorStop(0.4, inner.replace("1)", "0.5)"));
      grad.addColorStop(1, "rgba(11,230,214,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      return tex;
    };
    const dotCyan = makeDot("rgba(11,230,214,1)");
    const dotWhite = makeDot("rgba(232,240,242,1)");
    const dotMag = makeDot("rgba(255,59,107,1)");

    // ---- VORTEX: spiraling shell of particles ----
    const VN = 4200;
    const vpos = new Float32Array(VN * 3);
    const vcol = new Float32Array(VN * 3);
    const vphase = new Float32Array(VN);
    const vradius = new Float32Array(VN);
    const vspeed = new Float32Array(VN);
    const cCyan = new THREE.Color(0x0be6d6);
    const cWhite = new THREE.Color(0xdff5f3);
    const cMag = new THREE.Color(0xff3b6b);

    for (let i = 0; i < VN; i++) {
      const a = Math.random() * Math.PI * 2;
      const shell = Math.random() ** 0.6;
      const r = 2 + shell * 5.5;
      const y = (Math.random() - 0.5) * 9 * (1 - shell * 0.4);
      vpos[i * 3] = Math.cos(a) * r;
      vpos[i * 3 + 1] = y;
      vpos[i * 3 + 2] = Math.sin(a) * r;
      vphase[i] = a;
      vradius[i] = r;
      vspeed[i] = 0.08 + Math.random() * 0.22;
      const c = Math.random() < 0.08 ? cMag : Math.random() < 0.7 ? cCyan : cWhite;
      vcol[i * 3] = c.r; vcol[i * 3 + 1] = c.g; vcol[i * 3 + 2] = c.b;
    }
    const vgeo = new THREE.BufferGeometry();
    vgeo.setAttribute("position", new THREE.BufferAttribute(vpos, 3));
    vgeo.setAttribute("color", new THREE.BufferAttribute(vcol, 3));
    const vmat = new THREE.PointsMaterial({
      size: 0.14, map: dotCyan, vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9,
    });
    const vortex = new THREE.Points(vgeo, vmat);
    group.add(vortex);

    // ---- CORE: dense bright nucleus ----
    const CN = 900;
    const cpos = new Float32Array(CN * 3);
    for (let i = 0; i < CN; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      const r = Math.random() ** 2 * 1.9;
      cpos[i * 3] = r * Math.sin(b) * Math.cos(a);
      cpos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a);
      cpos[i * 3 + 2] = r * Math.cos(b);
    }
    const cgeo = new THREE.BufferGeometry();
    cgeo.setAttribute("position", new THREE.BufferAttribute(cpos, 3));
    const cmat = new THREE.PointsMaterial({
      size: 0.2, map: dotWhite, color: 0x0be6d6, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.95,
    });
    const core = new THREE.Points(cgeo, cmat);
    group.add(core);

    // ---- DUST: far ambient field for depth ----
    const DN = 700;
    const dpos = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) {
      dpos[i * 3] = (Math.random() - 0.5) * 34;
      dpos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      dpos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 6;
    }
    const dgeo = new THREE.BufferGeometry();
    dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
    const dmat = new THREE.PointsMaterial({
      size: 0.08, map: dotWhite, color: 0x2b6f74, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5,
    });
    const dust = new THREE.Points(dgeo, dmat);
    scene.add(dust);

    // ---- RIG: suspension cables from above ----
    const rig = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 1.6;
      const pts = [
        new THREE.Vector3(x, 11, (Math.random() - 0.5) * 2),
        new THREE.Vector3(x * 0.4, 3, (Math.random() - 0.5) * 1),
        new THREE.Vector3(x * 0.12, 0.5, 0),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(30));
      const m = new THREE.LineBasicMaterial({ color: 0x0be6d6, transparent: true, opacity: 0.12 });
      rig.add(new THREE.Line(g, m));
    }
    group.add(rig);

    // ---- interaction: mouse parallax ----
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    function onMove(e) {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = nx * 0.6;
      target.y = ny * 0.4;
    }
    window.addEventListener("pointermove", onMove);

    // ---- animate ----
    const clock = new THREE.Clock();
    let raf;
    const vposAttr = vgeo.attributes.position;

    function animate() {
      const t = clock.getElapsedTime();
      const level = synth.level(); // music loudness 0..1

      // smooth camera parallax
      cur.x += (target.x - cur.x) * 0.04;
      cur.y += (target.y - cur.y) * 0.04;
      camera.position.x = cur.x * 3;
      camera.position.y = -cur.y * 2;
      camera.lookAt(0, 0, 0);

      const spin = reduced ? 0.03 : 0.12;
      group.rotation.y = t * spin;
      group.rotation.x = Math.sin(t * 0.15) * 0.08 - cur.y * 0.15;

      // vortex particles spiral + breathe with music
      const breathe = 1 + Math.sin(t * 0.6) * 0.03 + level * 0.14;
      for (let i = 0; i < VN; i++) {
        vphase[i] += vspeed[i] * 0.006 * (reduced ? 0.3 : 1) * (1 + level * 0.6);
        const r = vradius[i] * breathe;
        vposAttr.array[i * 3] = Math.cos(vphase[i]) * r;
        vposAttr.array[i * 3 + 2] = Math.sin(vphase[i]) * r;
      }
      vposAttr.needsUpdate = true;

      core.scale.setScalar(breathe * (1 + level * 0.25));
      cmat.opacity = 0.75 + level * 0.25;
      vmat.size = 0.14 + level * 0.08;

      dust.rotation.y = t * 0.02;
      rig.rotation.y = group.rotation.y;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    }
    animate();

    function onResize() {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      renderer.dispose();
      vgeo.dispose(); cgeo.dispose(); dgeo.dispose();
      vmat.dispose(); cmat.dispose(); dmat.dispose();
      [dotCyan, dotWhite, dotMag].forEach((t) => t.dispose());
      if (renderer.domElement.parentNode) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="hero-scene" aria-hidden="true" />;
}
