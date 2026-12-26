export const hologramRingVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const hologramRingFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform float uActive;
  uniform vec3 uColor;
  varying vec2 vUv;

  #define PI 3.14159265359

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);
    if (dist > 1.0) discard;

    float angle = atan(centered.y, centered.x);
    float speed = 1.0 + uHover * 1.1 + uActive * 1.4;

    // Outer segmented HUD ring
    float outerRing = smoothstep(0.025, 0.0, abs(dist - 0.86));
    float outerArc = step(0.18, sin(angle * 4.0 + uTime * 0.9 * speed));

    // Middle continuous glowing ring
    float midRing = smoothstep(0.028, 0.0, abs(dist - 0.66));

    // Inner counter-rotating dashed ring
    float innerRing = smoothstep(0.02, 0.0, abs(dist - 0.46));
    float innerDash = step(0.0, sin(angle * 10.0 - uTime * 1.35 * speed));

    // Soft radial core glow
    float coreGlow = exp(-dist * 3.8) * 0.32;

    // Subtle pulse
    float pulse = 0.88 + 0.12 * sin(uTime * 2.6 + dist * 6.0);

    float intensity =
      outerRing * (0.35 + 0.65 * outerArc) * 0.95 +
      midRing * 1.1 +
      innerRing * (0.3 + 0.7 * innerDash) * 0.8 +
      coreGlow;

    float boost = 1.0 + uHover * 0.65 + uActive * 0.9;
    float edgeFade = smoothstep(1.0, 0.82, dist);
    float alpha = clamp(intensity * pulse * boost * edgeFade, 0.0, 1.0);

    vec3 finalColor = uColor * (1.15 + uHover * 0.45 + uActive * 0.55);
    gl_FragColor = vec4(finalColor, alpha * 0.68);
  }
`;

export const hologramBeamVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const hologramBeamFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform float uActive;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    // Fade vertically from base (0.0) to top (1.0)
    float verticalFade = pow(1.0 - vUv.y, 1.85);
    // Subtle vertical light streaks
    float streaks = 0.75 + 0.25 * sin(vUv.x * 38.0 + uTime * 1.4);
    float shimmer = 0.9 + 0.1 * sin(vUv.y * 24.0 - uTime * 3.0);

    float boost = 0.08 + uHover * 0.12 + uActive * 0.18;
    float alpha = verticalFade * streaks * shimmer * boost;

    gl_FragColor = vec4(uColor * 1.15, clamp(alpha, 0.0, 0.35));
  }
`;
