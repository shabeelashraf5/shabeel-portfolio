"use client";

import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface MacBookAirM2Props {
  isHovered: boolean;
}

const KEY_ROWS: number[][] = [
  // Function row (14 keys)
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.3],
  // Number row
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
  // QWERTY row
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
  // ASDF row
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
  // ZXCV row
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35],
  // Bottom modifier + spacebar row
  [1.1, 1.1, 1.1, 1.35, 5.2, 1.35, 1.1, 1, 1, 1],
];

function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 660;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep mountain/cyan-indigo backdrop matching portfolio aesthetic
    const bg = ctx.createLinearGradient(0, 0, 1024, 660);
    bg.addColorStop(0, "#0b1f3a");
    bg.addColorStop(0.55, "#153a5e");
    bg.addColorStop(1, "#091526");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 660);

    // Subtle radial cyan glow
    const glow = ctx.createRadialGradient(512, 290, 20, 512, 290, 360);
    glow.addColorStop(0, "rgba(100, 210, 255, 0.34)");
    glow.addColorStop(1, "rgba(100, 210, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 660);

    // Subtle horizon mountain silhouettes
    ctx.fillStyle = "rgba(8, 22, 42, 0.65)";
    ctx.beginPath();
    ctx.moveTo(0, 520);
    ctx.lineTo(180, 410);
    ctx.lineTo(360, 470);
    ctx.lineTo(560, 380);
    ctx.lineTo(780, 450);
    ctx.lineTo(1024, 395);
    ctx.lineTo(1024, 660);
    ctx.lineTo(0, 660);
    ctx.closePath();
    ctx.fill();

    // Top macOS menu bar hint
    ctx.fillStyle = "rgba(6, 14, 26, 0.45)";
    ctx.fillRect(0, 0, 1024, 34);

    // Center avatar circle with SA monogram
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 245, 74, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(10, 26, 48, 0.9)";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#64D2FF";
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 48px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SA", 512, 248);

    // Name & title
    ctx.fillStyle = "#F4F8FF";
    ctx.font = "600 34px system-ui, -apple-system, sans-serif";
    ctx.fillText("Mohamed Shabeel Ashraf", 512, 372);

    ctx.fillStyle = "#9ED8F5";
    ctx.font = "400 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      "Full Stack Developer  |  AI Application Developer",
      512,
      414
    );

    // Glass pill CTA
    ctx.fillStyle = "rgba(100, 210, 255, 0.16)";
    ctx.strokeStyle = "rgba(100, 210, 255, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(412, 456, 200, 48, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("About Me  →", 512, 481);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  if (ctx) {
    const avatar = new Image();
    avatar.src = "/image/shabeel-photo.png";
    avatar.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(512, 245, 72, 0, Math.PI * 2);
      ctx.clip();
      const aspect = avatar.width / avatar.height || 1;
      const drawH = 152;
      const drawW = drawH * aspect;
      ctx.drawImage(avatar, 512 - drawW / 2, 245 - drawH / 2 + 6, drawW, drawH);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(512, 245, 74, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#64D2FF";
      ctx.stroke();

      texture.needsUpdate = true;
    };
  }

  return texture;
}

export function MacBookAirM2({ isHovered }: MacBookAirM2Props) {
  const screenTexture = useMemo(() => createScreenTexture(), []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  const midnightColor = "#2a3444";
  const darkMetal = "#141922";
  const keyCapColor = "#181d26";

  // Precompute keycap positions inside keyboard well
  const keyMeshes = useMemo(() => {
    const items: { x: number; z: number; w: number; d: number }[] = [];
    const wellWidth = 0.56;
    const wellDepth = 0.21;
    const rowStep = wellDepth / KEY_ROWS.length;
    const startZ = -wellDepth / 2 + rowStep / 2;

    KEY_ROWS.forEach((row, rIdx) => {
      const totalUnits = row.reduce((acc, u) => acc + u, 0);
      const unitWidth = wellWidth / totalUnits;
      let cursorX = -wellWidth / 2;
      const z = startZ + rIdx * rowStep;

      row.forEach((units) => {
        const w = units * unitWidth;
        items.push({
          x: cursorX + w / 2,
          z,
          w: w - 0.0045,
          d: rowStep - 0.005,
        });
        cursorX += w;
      });
    });

    return items;
  }, []);

  const emissiveIntensity = isHovered ? 0.95 : 0.62;

  return (
    <group position={[0, 0.004, 0]}>
      {/* 4 Rubber Feet */}
      {[
        [-0.28, -0.14],
        [0.28, -0.14],
        [-0.28, 0.2],
        [0.28, 0.2],
      ].map(([fx, fz], i) => (
        <mesh key={i} position={[fx, 0.003, fz]}>
          <cylinderGeometry args={[0.018, 0.018, 0.006, 16]} />
          <meshStandardMaterial color="#0d1016" roughness={0.9} />
        </mesh>
      ))}

      {/* M2 Flat Unibody Base */}
      <RoundedBox
        args={[0.68, 0.019, 0.46]}
        radius={0.008}
        smoothness={4}
        castShadow
        receiveShadow
        position={[0, 0.015, 0.03]}
      >
        <meshStandardMaterial
          color={midnightColor}
          metalness={0.86}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Recessed Keyboard Well */}
      <mesh position={[0, 0.0246, -0.025]} receiveShadow>
        <boxGeometry args={[0.575, 0.002, 0.222]} />
        <meshStandardMaterial color={darkMetal} roughness={0.75} metalness={0.2} />
      </mesh>

      {/* Individual Keycaps */}
      {keyMeshes.map((k, idx) => (
        <mesh
          key={idx}
          position={[k.x, 0.0265, -0.025 + k.z]}
          castShadow
        >
          <boxGeometry args={[k.w, 0.0035, k.d]} />
          <meshStandardMaterial
            color={keyCapColor}
            roughness={0.55}
            metalness={0.15}
          />
        </mesh>
      ))}

      {/* Force Touch Trackpad */}
      <RoundedBox
        args={[0.24, 0.002, 0.145]}
        radius={0.001}
        smoothness={2}
        position={[0, 0.0248, 0.17]}
      >
        <meshStandardMaterial
          color="#242d3b"
          metalness={0.82}
          roughness={0.32}
        />
      </RoundedBox>

      {/* Front Thumb Notch */}
      <mesh position={[0, 0.021, 0.256]}>
        <boxGeometry args={[0.11, 0.007, 0.012]} />
        <meshStandardMaterial color="#18202c" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Left Side Ports (MagSafe + 2x Thunderbolt) */}
      <mesh position={[-0.34, 0.015, -0.11]}>
        <boxGeometry args={[0.004, 0.006, 0.024]} />
        <meshStandardMaterial color="#0b0e13" roughness={0.5} />
      </mesh>
      <mesh position={[-0.34, 0.015, -0.065]}>
        <boxGeometry args={[0.004, 0.005, 0.016]} />
        <meshStandardMaterial color="#0b0e13" roughness={0.5} />
      </mesh>
      <mesh position={[-0.34, 0.015, -0.035]}>
        <boxGeometry args={[0.004, 0.005, 0.016]} />
        <meshStandardMaterial color="#0b0e13" roughness={0.5} />
      </mesh>

      {/* Hinge Barrel */}
      <mesh
        position={[0, 0.024, -0.192]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.009, 0.009, 0.54, 16]} />
        <meshStandardMaterial color="#11151d" roughness={0.55} metalness={0.4} />
      </mesh>

      {/* Hinged Lid + Liquid Retina Display */}
      <group position={[0, 0.024, -0.192]} rotation={[-0.28, 0, 0]}>
        {/* Aluminum Lid Shell */}
        <RoundedBox
          args={[0.68, 0.44, 0.01]}
          radius={0.0045}
          smoothness={4}
          castShadow
          position={[0, 0.22, 0]}
        >
          <meshStandardMaterial
            color={midnightColor}
            metalness={0.86}
            roughness={0.26}
          />
        </RoundedBox>

        {/* Black Glass Bezel */}
        <mesh position={[0, 0.22, 0.0054]}>
          <planeGeometry args={[0.656, 0.418]} />
          <meshStandardMaterial color="#070a10" roughness={0.18} metalness={0.1} />
        </mesh>

        {/* Liquid Retina Display */}
        <mesh position={[0, 0.222, 0.0058]}>
          <planeGeometry args={[0.638, 0.398]} />
          <meshPhysicalMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={emissiveIntensity}
            roughness={0.12}
            metalness={0.05}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Signature M2 Camera Notch */}
        <mesh position={[0, 0.413, 0.0062]}>
          <boxGeometry args={[0.072, 0.016, 0.001]} />
          <meshStandardMaterial color="#05070b" roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
