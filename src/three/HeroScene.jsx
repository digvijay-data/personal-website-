import React, { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Data core: points on a sphere, linked to their nearest neighbours   */
/* ------------------------------------------------------------------ */

function fibonacciSphere(n, r) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push(new THREE.Vector3(Math.cos(t) * rad * r, y * r, Math.sin(t) * rad * r));
  }
  return pts;
}

function DataCore({ radius = 1.55 }) {
  const group = useRef();
  const { pointGeo, lineGeo } = useMemo(() => {
    const pts = fibonacciSphere(220, radius);
    const a = new THREE.Color("#34d399");
    const b = new THREE.Color("#38bdf8");
    const c = new THREE.Color("#a78bfa");
    const pos = new Float32Array(pts.length * 3);
    const col = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      pos.set([p.x, p.y, p.z], i * 3);
      const t = (p.y / radius + 1) / 2;
      const k = t < 0.5 ? a.clone().lerp(b, t * 2) : b.clone().lerp(c, (t - 0.5) * 2);
      col.set([k.r, k.g, k.b], i * 3);
    });
    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pointGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const seg = [];
    const segCol = [];
    const maxD = radius * 0.36;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxD && (i * 7 + j) % 3 === 0) {
          seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          segCol.push(col[i * 3], col[i * 3 + 1], col[i * 3 + 2], col[j * 3], col[j * 3 + 1], col[j * 3 + 2]);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(segCol, 3));
    return { pointGeo, lineGeo };
  }, [radius]);

  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.12;
    group.current.rotation.x = Math.sin(performance.now() / 6000) * 0.15;
  });

  return (
    <group ref={group}>
      <points geometry={pointGeo}>
        <pointsMaterial size={0.045} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
      </points>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.28} depthWrite={false} />
      </lineSegments>
      {/* inner glow */}
      <mesh>
        <sphereGeometry args={[radius * 0.62, 48, 48]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.07} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[radius * 0.45, 1]} />
        <meshBasicMaterial color="#34d399" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Rings() {
  const a = useRef();
  const b = useRef();
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.z += dt * 0.15;
    if (b.current) b.current.rotation.z -= dt * 0.1;
  });
  return (
    <>
      <mesh ref={a} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.25, 0.006, 8, 160]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.55} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 1.8, -0.5, 0]}>
        <torusGeometry args={[2.6, 0.004, 8, 160]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </mesh>
    </>
  );
}

function Stars({ count = 1200, radius = 40 }) {
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.5 + Math.random() * 0.5);
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 10], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count, radius]);
  const ref = useRef();
  useFrame((_, dt) => ref.current && (ref.current.rotation.y += dt * 0.01));
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.08} color="#cbd5e1" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Float({ children, speed = 1.5, seed = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + seed;
    ref.current.position.y = Math.sin(t) * 0.09;
    ref.current.rotation.x = Math.cos(t / 1.3) * 0.04;
    ref.current.rotation.z = Math.sin(t / 1.7) * 0.025;
  });
  return <group ref={ref}>{children}</group>;
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function roundedPlane(w, h, r) {
  const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 8);
  // map UVs to 0..1 so the texture fills the shape
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

/* ------------------------------------------------------------------ */
/*  Floating project screens                                            */
/* ------------------------------------------------------------------ */

function Screen({ url, position, rotation, scale, onClick, seed }) {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  const tex = useLoader(THREE.TextureLoader, url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const [w, h] = scale;
  const imgGeo = useMemo(() => roundedPlane(w, h, 0.05), [w, h]);
  const frameGeo = useMemo(() => roundedPlane(w + 0.06, h + 0.06, 0.07), [w, h]);
  const target = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  useFrame((_, dt) => {
    if (!ref.current) return;
    target.setScalar(hover ? 1.08 : 1);
    ref.current.scale.lerp(target, Math.min(1, dt * 8));
  });
  return (
    <group position={position} rotation={rotation}>
      <Float seed={seed}>
        <group ref={ref}>
          <mesh geometry={frameGeo} position={[0, 0, -0.01]}>
            <meshBasicMaterial color={hover ? "#34d399" : "#334155"} transparent opacity={0.9} />
          </mesh>
          <mesh
            geometry={imgGeo}
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHover(true);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHover(false);
              document.body.style.cursor = "";
            }}
          >
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Camera rig: follows the pointer a little                            */
/* ------------------------------------------------------------------ */

function Rig({ offsetX, camZ }) {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    target.set(offsetX + pointer.x * 0.5, pointer.y * 0.35, camZ);
    camera.position.lerp(target, Math.min(1, dt * 2.5));
    camera.lookAt(offsetX, 0, 0);
  });
  return null;
}

export default function HeroScene({ screens, onOpen, compact = false }) {
  // On wide screens the scene sits to the right of the headline.
  const offsetX = compact ? 0 : -2.75;
  const camZ = compact ? 8.6 : 10;
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const layout = [
    { position: [-1.75, 1.25, 0.7], rotation: [0, 0.35, 0.04], scale: [1.7, 1.06] },
    { position: [1.8, 1.0, 0.3], rotation: [0, -0.4, -0.03], scale: [1.6, 1.0] },
    { position: [-1.45, -1.3, 1.1], rotation: [0.05, 0.3, -0.02], scale: [1.6, 1.0] },
    { position: [1.65, -1.35, 0.9], rotation: [0.05, -0.35, 0.03], scale: [1.5, 0.94] },
  ];

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [offsetX, 0, camZ], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduce ? "demand" : "always"}
      style={{ pointerEvents: "auto" }}
    >
      <Suspense fallback={null}>
        <Stars />
        <DataCore />
        <Rings />
        {screens.slice(0, compact ? 2 : 4).map((s, i) => (
          <Screen key={s.slug} url={s.url} seed={i * 1.7} onClick={() => onOpen(s.slug)} {...layout[i]} />
        ))}
      </Suspense>
      <Rig offsetX={offsetX} camZ={camZ} />
    </Canvas>
  );
}
