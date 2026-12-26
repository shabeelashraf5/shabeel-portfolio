"use client";

import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface IMacDesktopProps {
  isHovered: boolean;
}

const MAGIC_KEY_ROWS: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
  [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
  [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
  [1, 1, 1, 1.3, 4.8, 1.3, 1, 1, 1, 1],
];

function createDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 580;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 1024, 580);
    bg.addColorStop(0, "#050d1a");
    bg.addColorStop(0.5, "#0a1d36");
    bg.addColorStop(1, "#061121");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 580);

    // Subtle top macOS bar
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(0, 0, 1024, 30);

    // Header
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 30px system-ui, sans-serif";
    ctx.fillText("My Projects", 48, 84);
    ctx.fillStyle = "#64D2FF";
    ctx.font = "400 17px system-ui, sans-serif";
    ctx.fillText("Innovative Solutions", 48, 112);

    const cards = [
      { title: "INBI.cloud", sub: "AI-Powered ERP Solution" },
      { title: "Fleet & Operations", sub: "Operational Prototype" },
    ];

    cards.forEach((card, i) => {
      const x = 48 + i * 476;
      const y = 148;
      ctx.fillStyle = "rgba(100, 210, 255, 0.08)";
      ctx.strokeStyle = "rgba(100, 210, 255, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, 444, 340, 20);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x + 222, y + 114, 46, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(100, 210, 255, 0.16)";
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 26px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(card.title, x + 222, y + 218);

      ctx.fillStyle = "#8FD8FA";
      ctx.font = "400 18px system-ui, sans-serif";
      ctx.fillText(card.sub, x + 222, y + 252);
      ctx.textAlign = "left";
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  if (ctx) {
    // Fleet icon inside right circle
    ctx.save();
    ctx.strokeStyle = "#8FD8FA";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(720, 248, 52, 28, 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(732, 280, 7, 0, Math.PI * 2);
    ctx.arc(760, 280, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    tex.needsUpdate = true;

    // INBI logo inside left circle
    const img = new Image();
    img.src = "/image/project-logo/inbi-single.png";
    img.onload = () => {
      ctx.drawImage(img, 244, 230, 52, 64);
      tex.needsUpdate = true;
    };
  }

  return tex;
}

export function IMacDesktop({ isHovered }: IMacDesktopProps) {
  const texture = useMemo(() => createDisplayTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);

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

  const emissiveIntensity = isHovered ? 1.0 : 0.78;
  const aluminumColor = "#6f7782";
  const darkTrim = "#181d26";

  return (
    <group position={[0, 0.006, 0]}>
      {/* Machined Space-Grey Aluminum L-Stand Base */}
      <RoundedBox
        args={[0.25, 0.01, 0.18]}
        radius={0.004}
        castShadow
        receiveShadow
        position={[0, 0.005, 0.01]}
      >
        <meshStandardMaterial
          color={aluminumColor}
          roughness={0.22}
          metalness={0.88}
        />
      </RoundedBox>

      {/* Tapered Vertical Neck */}
      <mesh castShadow position={[0, 0.135, -0.058]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.11, 0.25, 0.014]} />
        <meshStandardMaterial
          color={aluminumColor}
          roughness={0.22}
          metalness={0.88}
        />
      </mesh>

      {/* Machined Hinge Cylinder */}
      <mesh position={[0, 0.255, -0.036]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.01, 0.01, 0.12, 16]} />
        <meshStandardMaterial color="#4b525c" roughness={0.28} metalness={0.88} />
      </mesh>

      {/* Studio Display / iMac Pro Unibody Enclosure */}
      <group position={[0, 0.38, 0]} rotation={[-0.04, 0, 0]}>
        {/* Brushed Aluminum Chassis */}
        <RoundedBox args={[0.9, 0.54, 0.022]} radius={0.008} castShadow>
          <meshStandardMaterial
            color={aluminumColor}
            roughness={0.22}
            metalness={0.88}
          />
        </RoundedBox>

        {/* Edge-to-Edge Black Glass Bezel */}
        <RoundedBox
          args={[0.882, 0.522, 0.004]}
          radius={0.005}
          position={[0, 0, 0.0105]}
        >
          <meshStandardMaterial color="#06090f" roughness={0.14} metalness={0.2} />
        </RoundedBox>

        {/* Top Center Camera */}
        <mesh position={[0, 0.25, 0.013]}>
          <circleGeometry args={[0.0038, 16]} />
          <meshStandardMaterial color="#1a2230" roughness={0.2} />
        </mesh>

        {/* Bright Retina 5K Display */}
        <mesh position={[0, 0, 0.0132]}>
          <planeGeometry args={[0.854, 0.488]} />
          <meshPhysicalMaterial
            map={texture}
            emissiveMap={texture}
            emissive="#ffffff"
            emissiveIntensity={emissiveIntensity}
            roughness={0.1}
            clearcoat={0.95}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </group>

      {/* Space-Grey Magic Keyboard with Dark Keycaps */}
      <group position={[-0.06, 0.005, 0.22]}>
        <RoundedBox
          args={[0.38, 0.008, 0.138]}
          radius={0.003}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#4a525d"
            roughness={0.28}
            metalness={0.82}
          />
        </RoundedBox>
        <mesh position={[0, 0.0042, 0]}>
          <boxGeometry args={[0.362, 0.001, 0.122]} />
          <meshStandardMaterial color="#12161d" roughness={0.65} />
        </mesh>
        {magicKeys.map((k, idx) => (
          <mesh key={idx} position={[k.x, 0.0056, k.z]} castShadow>
            <boxGeometry args={[k.w, 0.0024, k.d]} />
            <meshStandardMaterial
              color={darkTrim}
              roughness={0.48}
              metalness={0.22}
            />
          </mesh>
        ))}
      </group>

      {/* Space-Black Magic Mouse */}
      <RoundedBox
        args={[0.07, 0.012, 0.118]}
        radius={0.006}
        castShadow
        receiveShadow
        position={[0.21, 0.006, 0.22]}
      >
        <meshPhysicalMaterial
          color="#1b2029"
          roughness={0.14}
          metalness={0.5}
          clearcoat={0.9}
        />
      </RoundedBox>
    </group>
  );
}
