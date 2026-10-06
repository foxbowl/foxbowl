import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The site's one deliberately cinematic set-piece: a pinned section where
 * the scrollbar IS a dolly camera moving through four brand beats laid out
 * along -z. Distance-based opacity (not scroll-progress bands) drives each
 * beat's reveal, so the transition point is wherever the camera physically
 * is, not an arbitrary percentage — it keeps the whole thing feeling like
 * one continuous camera move rather than four cross-fading slides.
 */
const BEATS = [
  { z: 0, eyebrow: "01 — The Seed", title: "It starts with the lotus.", body: "A single seed, harvested by hand from still water — nothing added, nothing rushed." },
  { z: -7, eyebrow: "02 — The Roast", title: "Air, not oil.", body: "Puffed under gentle heat until it's light enough to float — the only \"frying\" is a myth we don't need." },
  { z: -14, eyebrow: "03 — Sealed Fresh", title: "Sealed the moment it's ready.", body: "Locked away from air and light within minutes of roasting, so the crunch you get is the crunch we made." },
  { z: -21, eyebrow: "04 — Poured to Share", title: "Made for the bowl, not the shelf.", body: "Every batch ends the same way — poured out, passed around, gone before the movie's over." },
] as const;

function makeShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(43,27,16,0.4)");
  grad.addColorStop(0.6, "rgba(43,27,16,0.12)");
  grad.addColorStop(1, "rgba(43,27,16,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function BrandJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<HTMLDivElement[]>([]);
  const railRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    wrap.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfff2e2, 0.4);
    scene.add(ambient);

    // One colored point light per beat, faded in/out as the camera nears —
    // this is the "progressive lighting change" the journey is built on.
    const beatLights = BEATS.map((beat, i) => {
      const colors = [0xbfd8ff, 0xffb066, 0xff7a00, 0xffd9ad];
      const light = new THREE.PointLight(colors[i], 0, 16);
      light.position.set(1.5, 1.5, beat.z + 2);
      scene.add(light);
      return light;
    });
    const keyLight = new THREE.DirectionalLight(0xffe9d2, 1.4);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    // --- Beat 1: the seed ---
    const seedGeo = new THREE.IcosahedronGeometry(0.55, 1);
    const seedMat = new THREE.MeshPhysicalMaterial({ color: 0xd9c99a, roughness: 0.55, metalness: 0.05, clearcoat: 0.3 });
    const seed = new THREE.Mesh(seedGeo, seedMat);
    seed.position.set(0, 0, BEATS[0].z);
    scene.add(seed);

    // --- Beat 2: the roast (puffed kernel, warm & faceted) ---
    const kernelGeo = new THREE.IcosahedronGeometry(1, 2);
    kernelGeo.scale(1, 0.76, 1);
    const kernelMat = new THREE.MeshPhysicalMaterial({ color: 0xff8a1f, roughness: 0.35, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.3 });
    const kernel = new THREE.Mesh(kernelGeo, kernelMat);
    kernel.position.set(0, 0, BEATS[1].z);
    kernel.scale.setScalar(0.001);
    scene.add(kernel);

    const emberGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xffb066, transparent: true, opacity: 0 });
    const embers = Array.from({ length: 18 }, () => {
      const m = new THREE.Mesh(emberGeo, emberMat.clone());
      const angle = Math.random() * Math.PI * 2;
      const r = 0.8 + Math.random() * 1.2;
      m.position.set(Math.cos(angle) * r, Math.sin(angle) * r * 0.6, BEATS[1].z + (Math.random() - 0.5) * 1.5);
      scene.add(m);
      return m;
    });

    // --- Beat 3: sealed pack (rounded box shell) ---
    const packGeo = new THREE.BoxGeometry(1.3, 1.7, 0.4, 4, 4, 1);
    const packMat = new THREE.MeshPhysicalMaterial({ color: 0xe8620a, roughness: 0.3, metalness: 0.15, clearcoat: 0.7, transparent: true, opacity: 0 });
    const pack = new THREE.Mesh(packGeo, packMat);
    pack.position.set(0, 0, BEATS[2].z);
    scene.add(pack);
    const packKernel = new THREE.Mesh(kernelGeo, new THREE.MeshPhysicalMaterial({ color: 0xffd7a3, roughness: 0.4, transparent: true, opacity: 0 }));
    packKernel.scale.setScalar(0.4);
    packKernel.position.set(0, 0, BEATS[2].z + 0.5);
    scene.add(packKernel);

    // --- Beat 4: poured cluster, echoing the Hero's kernel motif as the
    // journey's resolution rather than reusing it verbatim (single large
    // kernel + a wide loose scatter, not the Hero's tight cluster) ---
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 64),
      new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, opacity: 0, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.6, BEATS[3].z);
    scene.add(shadow);

    const clusterDefs = [
      { pos: [0, 0.1, 0], scale: 1.1, color: 0xff8a1f },
      { pos: [-1.6, -0.9, -1], scale: 0.7, color: 0xffb066 },
      { pos: [1.5, -0.7, -0.6], scale: 0.6, color: 0xe8620a },
      { pos: [0.9, 0.9, -1.2], scale: 0.45, color: 0xffd7a3 },
      { pos: [-1, 0.8, -0.4], scale: 0.4, color: 0xffa64d },
    ] as const;
    const clusterKernels = clusterDefs.map(({ pos, scale, color }) => {
      const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0.1, clearcoat: 0.6, transparent: true, opacity: 0 });
      const m = new THREE.Mesh(kernelGeo, mat);
      m.position.set(pos[0], pos[1] - 1.6, BEATS[3].z + pos[2]);
      m.scale.setScalar(0.001);
      m.userData.targetScale = scale;
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      scene.add(m);
      return m;
    });

    const resize = () => {
      const { clientWidth, clientHeight } = wrap;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };
    resize();
    window.addEventListener("resize", resize);

    let targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;
    const onMouseMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      targetTiltY = ((e.clientX - r.left) / r.width - 0.5) * 0.25;
      targetTiltX = ((e.clientY - r.top) / r.height - 0.5) * -0.18;
    };
    window.addEventListener("mousemove", onMouseMove);

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      tiltX += (targetTiltX - tiltX) * 0.06;
      tiltY += (targetTiltY - tiltY) * 0.06;
      camera.rotation.y = tiltY;
      camera.rotation.x = tiltX;

      seed.rotation.y = t * 0.3;
      kernel.rotation.y = t * 0.2;
      kernel.rotation.x = t * 0.12;
      pack.rotation.y = Math.sin(t * 0.3) * 0.06;
      embers.forEach((m, i) => {
        m.position.y += Math.sin(t * 1.4 + i) * 0.002;
        (m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (m.material as THREE.MeshBasicMaterial).opacity);
      });
      clusterKernels.forEach((m, i) => {
        m.rotation.x += 0.002;
        m.rotation.y += 0.0015;
        m.position.y += Math.sin(t * 0.7 + i) * 0.0012;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    // Single scrubbed ScrollTrigger drives the camera dolly (z position)
    // and every beat's opacity as a function of distance-from-camera —
    // this is the "camera movement through the story" the section exists
    // to deliver, not four independently-triggered fade-ins.
    const dolly = { z: 6 };
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 4}`,
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
      pinSpacing: true,
      onUpdate: (self) => {
        const z = 6 - self.progress * (6 - (BEATS[3].z - 5));
        camera.position.z = z;

        const dist = (targetZ: number) => Math.abs(camera.position.z - targetZ);
        const visibility = (targetZ: number, span = 4) => THREE.MathUtils.clamp(1 - dist(targetZ) / span, 0, 1);

        const v0 = visibility(BEATS[0].z, 3.5);
        const v1 = visibility(BEATS[1].z, 4);
        const v2 = visibility(BEATS[2].z, 4);
        const v3 = visibility(BEATS[3].z, 5);

        seed.scale.setScalar(0.4 + v0 * 0.6);
        (seed.material as THREE.Material).opacity = 1;

        kernel.scale.setScalar(v1 * 0.85 + 0.001);
        embers.forEach((m) => ((m.material as THREE.MeshBasicMaterial).opacity = v1 * 0.7));

        (pack.material as THREE.MeshPhysicalMaterial).opacity = v2 * 0.92;
        pack.scale.setScalar(0.6 + v2 * 0.4);
        (packKernel.material as THREE.MeshPhysicalMaterial).opacity = v2 * 0.9;

        (shadow.material as THREE.MeshBasicMaterial).opacity = v3 * 0.5;
        clusterKernels.forEach((m) => {
          const target = (m.userData.targetScale as number) * (0.3 + v3 * 0.7);
          m.scale.setScalar(target);
          (m.material as THREE.MeshPhysicalMaterial).opacity = v3;
        });

        beatLights.forEach((light, i) => {
          const v = [v0, v1, v2, v3][i];
          light.intensity = v * 3.2;
        });

        captionRefs.current.forEach((el, i) => {
          if (!el) return;
          const v = [v0, v1, v2, v3][i];
          el.style.opacity = String(v);
          el.style.transform = `translateY(${(1 - v) * 16}px)`;
          el.style.pointerEvents = v > 0.5 ? "auto" : "none";
        });
        railRefs.current.forEach((el, i) => {
          if (!el) return;
          const v = [v0, v1, v2, v3][i];
          el.style.opacity = v > 0.4 ? "1" : "0.3";
          el.style.transform = `scaleY(${v > 0.4 ? 1.6 : 1})`;
        });
      },
    });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
      if (st) {
        st.revert();
        st.kill();
      }
      [seedGeo, kernelGeo, emberGeo, packGeo].forEach((g) => g.dispose());
      [seedMat, kernelMat, packMat].forEach((m) => m.dispose());
      embers.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      clusterKernels.forEach((m) => (m.material as THREE.Material).dispose());
      (packKernel.material as THREE.Material).dispose();
      shadow.geometry.dispose();
      (shadow.material as THREE.MeshBasicMaterial).map?.dispose();
      (shadow.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.parentNode?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section="brand-journey"
      className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-charcoal-900 via-[#2b1b10] to-charcoal-900"
    >
      <div ref={canvasWrapRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(20,12,7,0.75)_100%)] pointer-events-none" />

      {/* Progress rail — four thin marks, the current beat stretched taller */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 z-10">
        {BEATS.map((_, i) => (
          <span
            key={i}
            ref={(el) => { if (el) railRefs.current[i] = el; }}
            className="w-[2px] h-8 bg-brand-400 origin-center transition-opacity duration-300 rounded-full"
            style={{ opacity: 0.3 }}
          />
        ))}
      </div>

      {BEATS.map((beat, i) => (
        <div
          key={beat.title}
          ref={(el) => { if (el) captionRefs.current[i] = el; }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10"
          style={{ opacity: i === 0 ? 1 : 0, transition: "opacity 0.1s linear" }}
        >
          <span className="font-body text-xs uppercase tracking-[0.2em] text-brand-300 mb-4">{beat.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-cream-50 max-w-2xl leading-[1.1]">{beat.title}</h2>
          <p className="font-body text-cream-100/70 mt-5 max-w-md text-base md:text-lg">{beat.body}</p>
        </div>
      ))}
    </section>
  );
}