import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export interface FloatingObjectProps {
  /** Geometry to render as an ambient floating accent. */
  shape?: "icosahedron" | "torus" | "sphere" | "dodecahedron" | "octahedron";
  /** Hex color, e.g. "#ff7a00". */
  color?: string;
  /** Width/height in CSS pixels (square canvas). Default: 200. */
  size?: number;
  /** Rotation speed multiplier. Default: 1. */
  speed?: number;
  /** Opacity of the whole canvas element. Default: 1. */
  opacity?: number;
  /** Extra className on the wrapper, e.g. for absolute positioning. */
  className?: string;
  /** Inline style on the wrapper — handy for top/left/right/bottom placement. */
  style?: React.CSSProperties;
}

function makeGeometry(shape: FloatingObjectProps["shape"]) {
  switch (shape) {
    case "torus":
      return new THREE.TorusGeometry(0.62, 0.24, 24, 96);
    case "sphere":
      return new THREE.SphereGeometry(1, 32, 32);
    case "dodecahedron":
      return new THREE.DodecahedronGeometry(1, 0);
    case "octahedron":
      return new THREE.OctahedronGeometry(1, 0);
    case "icosahedron":
    default:
      return new THREE.IcosahedronGeometry(1, 1);
  }
}

/**
 * Lightweight ambient decoration: a small rotating Three.js primitive used
 * as background-depth filler behind section content. Purely decorative —
 * not meant to represent the product itself.
 */
export function FloatingObject({
  shape = "icosahedron",
  color = "#ff7a00",
  size = 200,
  speed = 1,
  opacity = 1,
  className = "",
  style,
}: FloatingObjectProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 4;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // WebGL unavailable or context limit reached — purely decorative, skip.
      return;
    }
    const canvas = renderer.domElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    wrap.appendChild(canvas);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(3, 4, 5);
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(keyLight, ambient);

    const geometry = makeGeometry(shape);
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.4,
      metalness: 0.15,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let frameId = 0;
    const start = performance.now();
    const animate = () => {
      const t = (performance.now() - start) / 1000;
      mesh.rotation.x = t * 0.3 * speed;
      mesh.rotation.y = t * 0.4 * speed;
      mesh.position.y = Math.sin(t * 0.6 * speed) * 0.15;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.parentNode?.removeChild(canvas);
    };
  }, [shape, color, size, speed]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size, opacity, pointerEvents: "none", ...style }}
    />
  );
}