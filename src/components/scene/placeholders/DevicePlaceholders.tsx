"use client";

import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { DeskObjectId } from "@/store/useWorldStore";
import { MacBookAirM2 } from "../models/MacBookAirM2";
import { IMacDesktop } from "../models/IMacDesktop";

interface PlaceholderProps {
  isHovered: boolean;
}

function createBookPageTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm cream paper
    ctx.fillStyle = "#f2ecde";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle ruled lines
    ctx.strokeStyle = "rgba(105, 92, 74, 0.35)";
    ctx.lineWidth = 2;
    for (let y = 56; y < 460; y += 26) {
      ctx.beginPath();
      ctx.moveTo(42, y);
      ctx.lineTo(470, y);
      ctx.stroke();
    }

    // Crisp chapter title & journal notes
    ctx.fillStyle = "#1f2937";
    ctx.font = "bold 28px Georgia, serif";
    ctx.fillText("My Journey", 44, 44);

    ctx.fillStyle = "#374151";
    ctx.font = "italic 18px Georgia, serif";
    ctx.fillText("2021 — Full Stack Systems", 44, 82);
    ctx.fillText("2023 — Enterprise ERP & AI", 44, 114);
    ctx.fillText("2025 — Voice AI & Cloud", 44, 146);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIMacTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 580;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 1024, 580);
    bg.addColorStop(0, "#071426");
    bg.addColorStop(1, "#0d2542");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 580);

    // Header
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 30px system-ui, sans-serif";
    ctx.fillText("My Projects", 44, 64);
    ctx.fillStyle = "#64D2FF";
    ctx.font = "400 18px system-ui, sans-serif";
    ctx.fillText("Innovative Solutions", 44, 92);

    const cards = [
      { title: "INBI.cloud", sub: "AI-Powered ERP Solution" },
      { title: "Fleet & Operations", sub: "Operational Prototype" },
    ];

    cards.forEach((card, i) => {
      const x = 56 + i * 472;
      const y = 140;
      ctx.fillStyle = "rgba(100, 210, 255, 0.1)";
      ctx.strokeStyle = "rgba(100, 210, 255, 0.48)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, 440, 340, 20);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x + 220, y + 112, 46, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(100, 210, 255, 0.18)";
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 26px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(card.title, x + 220, y + 215);

      ctx.fillStyle = "#8FD8FA";
      ctx.font = "400 18px system-ui, sans-serif";
      ctx.fillText(card.sub, x + 220, y + 250);
      ctx.textAlign = "left";
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (ctx) {
    // Draw Fleet icon inside right circle
    ctx.save();
    ctx.strokeStyle = "#8FD8FA";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(722, 234, 52, 28, 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(734, 266, 7, 0, Math.PI * 2);
    ctx.arc(762, 266, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    tex.needsUpdate = true;

    // Load INBI logo into left circle
    const img = new Image();
    img.src = "/image/project-logo/inbi-single.png";
    img.onload = () => {
      ctx.drawImage(img, 250, 220, 52, 64);
      tex.needsUpdate = true;
    };
  }

  return tex;
}

function createIPadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 520;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 720, 520);
    bg.addColorStop(0, "#091b33");
    bg.addColorStop(0.5, "#153d68");
    bg.addColorStop(1, "#0b223d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 520);

    const pills = ["React", "Next.js", "Node", "Postgres", "AWS"];
    pills.forEach((label, i) => {
      const cx = 86 + i * 136;
      const cy = 260;
      ctx.beginPath();
      ctx.arc(cx, cy, 50, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(100, 210, 255, 0.16)";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#64D2FF";
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 20px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, cx, cy);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIPhoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 740;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Ultramarine radial wallpaper matching iPhone 16 reference
    const bg = ctx.createLinearGradient(0, 0, 360, 740);
    bg.addColorStop(0, "#102857");
    bg.addColorStop(0.5, "#224a94");
    bg.addColorStop(1, "#0b1a3b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 360, 740);

    const glow = ctx.createRadialGradient(180, 360, 20, 180, 360, 220);
    glow.addColorStop(0, "rgba(116, 178, 255, 0.5)");
    glow.addColorStop(1, "rgba(16, 40, 87, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 360, 740);

    // SA Monogram
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 92px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SA", 180, 315);

    ctx.fillStyle = "#BEE3FF";
    ctx.font = "500 22px system-ui, sans-serif";
    ctx.fillText("Let's Connect", 180, 405);

    // Social pills
    ["in", "git", "@"].forEach((sym, i) => {
      const x = 90 + i * 90;
      ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      ctx.strokeStyle = "rgba(148, 214, 255, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 28, 495, 56, 56, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 20px system-ui, sans-serif";
      ctx.fillText(sym, x, 523);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function BookPlaceholder({ isHovered }: PlaceholderProps) {
  const pageTex = useMemo(() => createBookPageTexture(), []);
  useEffect(() => () => pageTex.dispose(), [pageTex]);
  const glow = isHovered ? 0.55 : 0.2;

  return (
    <group position={[0, 0.012, 0]}>
      {/* Black textured hardcover base (left + right boards + spine) */}
      <RoundedBox
        args={[0.56, 0.014, 0.4]}
        radius={0.004}
        castShadow
        receiveShadow
        position={[0, 0.007, 0]}
      >
        <meshStandardMaterial color="#1a1c21" roughness={0.78} metalness={0.08} />
      </RoundedBox>

      {/* Left page block + tilted top page */}
      <group position={[-0.132, 0.024, 0]} rotation={[0, 0, 0.05]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.245, 0.024, 0.365]} />
          <meshStandardMaterial color="#dfd6c3" roughness={0.9} />
        </mesh>
        <mesh
          position={[0, 0.0126, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[0.24, 0.36]} />
          <meshStandardMaterial map={pageTex} roughness={0.92} />
        </mesh>
      </group>

      {/* Right page block + tilted top page */}
      <group position={[0.132, 0.024, 0]} rotation={[0, 0, -0.05]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.245, 0.024, 0.365]} />
          <meshStandardMaterial color="#e5dcc9" roughness={0.9} />
        </mesh>
        <mesh
          position={[0, 0.0126, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[0.24, 0.36]} />
          <meshStandardMaterial map={pageTex} roughness={0.92} />
        </mesh>
      </group>

      {/* Center binding crease + subtle cyan accent */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.014, 0.012, 0.368]} />
        <meshStandardMaterial
          color="#64D2FF"
          emissive="#64D2FF"
          emissiveIntensity={glow * 1.8}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

const MAGIC_KEY_ROWS: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
  [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
  [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
  [1, 1, 1, 1.3, 4.8, 1.3, 1, 1, 1, 1],
];

export function IMacPlaceholder({ isHovered }: PlaceholderProps) {
  const texture = useMemo(() => createIMacTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);
  const emissiveIntensity = isHovered ? 0.92 : 0.62;

  const magicKeys = useMemo(() => {
    const items: { x: number; z: number; w: number; d: number }[] = [];
    const wellW = 0.355;
    const wellD = 0.118;
    const rowStep = wellD / MAGIC_KEY_ROWS.length;
    const startZ = -wellD / 2 + rowStep / 2;

    MAGIC_KEY_ROWS.forEach((row, rIdx) => {
      const total = row.reduce((a, b) => a + b, 0);
      const unit = wellW / total;
      let cx = -wellW / 2;
      const z = startZ + rIdx * rowStep;

      row.forEach((u) => {
        const w = u * unit;
        items.push({
          x: cx + w / 2,
          z,
          w: w - 0.0032,
          d: rowStep - 0.0034,
        });
        cx += w;
      });
    });
    return items;
  }, []);

  const skyBlue = "#9bbad6";
  const deepBlue = "#3b6b9c";

  return (
    <group position={[0, 0.008, 0]}>
      {/* Sky Blue Aluminum L-Stand Foot */}
      <RoundedBox
        args={[0.26, 0.01, 0.19]}
        radius={0.004}
        castShadow
        receiveShadow
        position={[0, 0.005, 0.01]}
      >
        <meshStandardMaterial color={skyBlue} roughness={0.26} metalness={0.82} />
      </RoundedBox>

      {/* Stand Neck */}
      <mesh castShadow position={[0, 0.125, -0.055]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.12, 0.24, 0.014]} />
        <meshStandardMaterial color={skyBlue} roughness={0.26} metalness={0.82} />
      </mesh>

      {/* Ultra-thin iMac Display Body (deep blue rear) */}
      <RoundedBox
        args={[0.88, 0.56, 0.018]}
        radius={0.007}
        castShadow
        position={[0, 0.37, 0]}
      >
        <meshStandardMaterial color={deepBlue} roughness={0.28} metalness={0.8} />
      </RoundedBox>

      {/* Front White Glass Bezel */}
      <mesh position={[0, 0.4, 0.0112]}>
        <planeGeometry args={[0.858, 0.482]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive="#e2e8f0"
          emissiveIntensity={0.08}
          roughness={0.2}
        />
      </mesh>

      {/* Signature Sky-Blue Chin */}
      <mesh position={[0, 0.126, 0.0114]}>
        <planeGeometry args={[0.858, 0.068]} />
        <meshStandardMaterial
          color="#9fc4e6"
          emissive="#6da2d4"
          emissiveIntensity={0.08}
          roughness={0.26}
          metalness={0.55}
        />
      </mesh>

      {/* Top Webcam Dot */}
      <mesh position={[0, 0.628, 0.0118]}>
        <circleGeometry args={[0.0045, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.2} />
      </mesh>

      {/* Liquid Retina Display */}
      <mesh position={[0, 0.4, 0.012]}>
        <planeGeometry args={[0.822, 0.448]} />
        <meshPhysicalMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={emissiveIntensity}
          roughness={0.12}
          clearcoat={0.88}
        />
      </mesh>

      {/* Matching Magic Keyboard + Individual White Keycaps */}
      <group position={[-0.06, 0.005, 0.22]}>
        <RoundedBox
          args={[0.38, 0.008, 0.138]}
          radius={0.003}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#b9cbe0" roughness={0.32} metalness={0.62} />
        </RoundedBox>
        {/* Subtle dark key well */}
        <mesh position={[0, 0.0042, 0]}>
          <boxGeometry args={[0.362, 0.001, 0.122]} />
          <meshStandardMaterial color="#8fa5bf" roughness={0.5} />
        </mesh>
        {/* White keycaps */}
        {magicKeys.map((k, idx) => (
          <mesh key={idx} position={[k.x, 0.0056, k.z]} castShadow>
            <boxGeometry args={[k.w, 0.0024, k.d]} />
            <meshStandardMaterial color="#f5f7fa" roughness={0.35} metalness={0.05} />
          </mesh>
        ))}
      </group>
      <RoundedBox
        args={[0.072, 0.012, 0.12]}
        radius={0.006}
        castShadow
        receiveShadow
        position={[0.21, 0.006, 0.22]}
      >
        <meshStandardMaterial color="#eef3f8" roughness={0.18} metalness={0.15} />
      </RoundedBox>
    </group>
  );
}

export function IPadPlaceholder({ isHovered }: PlaceholderProps) {
  const texture = useMemo(() => createIPadTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);
  const emissiveIntensity = isHovered ? 0.92 : 0.64;

  return (
    <group position={[0, 0.012, 0]} rotation={[-0.78, 0, 0]}>
      {/* Space Grey Aluminum Unibody */}
      <RoundedBox
        args={[0.46, 0.33, 0.013]}
        radius={0.008}
        castShadow
        receiveShadow
        position={[0, 0.145, 0]}
      >
        <meshStandardMaterial color="#676d75" roughness={0.28} metalness={0.84} />
      </RoundedBox>
      {/* Thin Black Bezel */}
      <mesh position={[0, 0.145, 0.007]}>
        <planeGeometry args={[0.442, 0.312]} />
        <meshStandardMaterial color="#090c11" roughness={0.18} />
      </mesh>
      {/* Display */}
      <mesh position={[0, 0.145, 0.0076]}>
        <planeGeometry args={[0.422, 0.292]} />
        <meshPhysicalMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={emissiveIntensity}
          roughness={0.12}
          clearcoat={0.92}
        />
      </mesh>
    </group>
  );
}

export function IPhonePlaceholder({ isHovered }: PlaceholderProps) {
  const texture = useMemo(() => createIPhoneTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);
  const emissiveIntensity = isHovered ? 0.95 : 0.68;

  const ultramarineBlue = "#5e85b5";

  return (
    <group position={[0, 0.01, 0]}>
      {/* MagSafe dock base */}
      <mesh castShadow receiveShadow position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.088, 0.098, 0.022, 24]} />
        <meshStandardMaterial color="#273140" roughness={0.35} metalness={0.75} />
      </mesh>

      {/* Upright iPhone 16 (Ultramarine Blue aluminum frame) */}
      <group position={[0, 0.142, 0.01]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[0.14, 0.282, 0.016]} radius={0.012} castShadow>
          <meshStandardMaterial
            color={ultramarineBlue}
            roughness={0.28}
            metalness={0.82}
          />
        </RoundedBox>
        {/* Black Glass Front */}
        <mesh position={[0, 0, 0.0084]}>
          <planeGeometry args={[0.128, 0.268]} />
          <meshStandardMaterial color="#060910" roughness={0.16} />
        </mesh>
        {/* OLED Display */}
        <mesh position={[0, 0, 0.0088]}>
          <planeGeometry args={[0.122, 0.258]} />
          <meshPhysicalMaterial
            map={texture}
            emissiveMap={texture}
            emissive="#ffffff"
            emissiveIntensity={emissiveIntensity}
            roughness={0.1}
            clearcoat={0.95}
          />
        </mesh>
        {/* Dynamic Island pill */}
        <mesh position={[0, 0.114, 0.0092]}>
          <boxGeometry args={[0.036, 0.01, 0.001]} />
          <meshStandardMaterial color="#030508" roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function createCvPaperTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 420;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Crisp off-white heavy resume paper
    ctx.fillStyle = "#f7f5f0";
    ctx.fillRect(0, 0, 420, 560);

    // Top accent bar
    ctx.fillStyle = "#0b2545";
    ctx.fillRect(28, 28, 364, 46);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.fillText("MOHAMED SHABEEL ASHRAF", 40, 50);
    ctx.fillStyle = "#64D2FF";
    ctx.font = "500 10px system-ui, sans-serif";
    ctx.fillText("FULL-STACK AI DEVELOPER  |  FDE", 40, 65);

    // Section headers & structured resume lines
    const sections = [
      { y: 102, title: "SUMMARY", lines: 3 },
      { y: 190, title: "EXPERIENCE", lines: 5 },
      { y: 325, title: "KEY PROJECTS", lines: 4 },
      { y: 440, title: "SKILLS & TECH", lines: 3 },
    ];

    sections.forEach((sec) => {
      ctx.fillStyle = "#0b2545";
      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.fillText(sec.title, 28, sec.y);
      ctx.fillStyle = "#64D2FF";
      ctx.fillRect(28, sec.y + 5, 68, 2);

      for (let i = 0; i < sec.lines; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#475569" : "#94a3b8";
        const w = i === sec.lines - 1 ? 230 : 350;
        ctx.fillRect(28, sec.y + 18 + i * 16, w, 5);
      }
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function CvPaperPlaceholder({ isHovered }: PlaceholderProps) {
  const tex = useMemo(() => createCvPaperTexture(), []);
  useEffect(() => () => tex.dispose(), [tex]);
  const glow = isHovered ? 0.45 : 0.15;

  return (
    <group position={[0, 0.008, 0]}>
      {/* Printed A4 Resume Sheet */}
      <mesh castShadow receiveShadow position={[0, 0.003, 0]}>
        <boxGeometry args={[0.26, 0.004, 0.35]} />
        <meshStandardMaterial color="#ede9df" roughness={0.85} />
      </mesh>
      <mesh
        position={[0, 0.0055, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[0.252, 0.342]} />
        <meshStandardMaterial
          map={tex}
          roughness={0.8}
          emissive="#64D2FF"
          emissiveIntensity={glow * 0.15}
        />
      </mesh>

      {/* Sleek Pen resting diagonally across the bottom-right corner */}
      <group position={[0.07, 0.011, 0.06]} rotation={[0, 0.48, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.006, 0.0055, 0.19, 16]} />
          <meshStandardMaterial color="#18202c" roughness={0.28} metalness={0.78} />
        </mesh>
        <mesh position={[0, 0.098, 0]}>
          <coneGeometry args={[0.0055, 0.018, 16]} />
          <meshStandardMaterial color="#d4a24c" roughness={0.25} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

export function renderDevicePlaceholder(
  id: DeskObjectId,
  isHovered: boolean
) {
  switch (id) {
    case "book":
      return <BookPlaceholder isHovered={isHovered} />;
    case "macbook":
      return <MacBookAirM2 isHovered={isHovered} />;
    case "imac":
      return <IMacDesktop isHovered={isHovered} />;
    case "ipad":
      return <IPadPlaceholder isHovered={isHovered} />;
    case "iphone":
      return <IPhonePlaceholder isHovered={isHovered} />;
    case "cv":
      return <CvPaperPlaceholder isHovered={isHovered} />;
  }
}
