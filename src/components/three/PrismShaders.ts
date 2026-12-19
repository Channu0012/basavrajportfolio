export const PRISM_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uHoverEnergy;
  uniform vec2 uPointer;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vRidge;

  vec3 prismProjection(vec3 p) {
    // Smooth architectural monolith / beveled prism via L8 norm
    vec3 a = abs(p);
    float norm8 = pow(pow(a.x, 8.0) + pow(a.y, 8.0) + pow(a.z, 8.0), 0.125);
    vec3 cube = p / max(norm8, 0.0001) * 0.98;
    // Slight architectural vertical taper and machined flute ribs
    cube.xz *= 1.0 - 0.06 * cube.y;
    float flute = sin(cube.y * 12.0) * 0.016;
    return cube + normalize(vec3(p.x, 0.0, p.z) + 0.0001) * flute;
  }

  vec3 apertureProjection(vec3 p) {
    // Optical camera lens / torus ring with subtle harmonic breathing
    float majorR = 0.96;
    float minorR = 0.34;
    float angle = atan(p.y, p.x);
    vec2 ringAxis = vec2(cos(angle), sin(angle));
    vec3 ringCenter = vec3(ringAxis * majorR, 0.0);

    vec3 localDir = normalize(p - ringCenter * 0.55 + vec3(0.0, 0.0, p.z * 0.65));
    float ripple = sin(angle * 3.0 - uTime * 1.1) * 0.025;
    float iris = cos(angle * 6.0 + uTime * 0.6) * 0.012;
    return ringCenter + localDir * (minorR + ripple + iris);
  }

  vec3 morphPoint(vec3 basePos, float m) {
    vec3 studentForm = prismProjection(basePos);
    vec3 creatorForm = apertureProjection(basePos);
    float t = smoothstep(0.0, 1.0, m);
    // Mid-transition twist for kinetic sculptural transition
    float twist = sin(t * 3.14159265) * 0.65 * basePos.y;
    float c = cos(twist);
    float s = sin(twist);
    vec3 blended = mix(studentForm, creatorForm, t);
    blended.xz = mat2(c, -s, s, c) * blended.xz;

    // Subtle pointer magnetic ripple
    float wave = sin(blended.y * 4.5 + uTime * 1.8) * 0.022 * (0.35 + uHoverEnergy);
    blended += normalize(blended + 0.001) * wave;
    return blended;
  }

  void main() {
    vec3 nBase = normalize(position);
    vec3 pos = morphPoint(nBase, uMorph);

    // Finite-difference normal estimation for crisp speculars across morph
    float eps = 0.025;
    vec3 tangent1 = normalize(cross(nBase, abs(nBase.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 tangent2 = normalize(cross(nBase, tangent1));
    vec3 p1 = morphPoint(normalize(nBase + tangent1 * eps), uMorph);
    vec3 p2 = morphPoint(normalize(nBase + tangent2 * eps), uMorph);
    vec3 morphedNormal = normalize(cross(p1 - pos, p2 - pos));
    if (dot(morphedNormal, pos) < 0.0) {
      morphedNormal = -morphedNormal;
    }

    // Subtle pointer tilt bias
    pos.x += uPointer.x * 0.03 * (1.0 - abs(pos.z));
    pos.y += uPointer.y * 0.03 * (1.0 - abs(pos.z));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * morphedNormal);
    vLocalPos = pos;
    vRidge = abs(sin(pos.x * 16.0) * sin(pos.y * 16.0));

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const PRISM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uThemeMix;
  uniform float uWireframe;
  uniform float uOpacity;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vRidge;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);

    // Dual studio lights: crisp overhead key + cool/warm rim
    vec3 keyDir = normalize(vec3(0.65, 0.85, 0.72));
    vec3 rimDir = normalize(vec3(-0.75, -0.35, 0.55));
    vec3 fillDir = normalize(vec3(0.2, -0.8, 0.4));

    float diffKey = max(dot(N, keyDir), 0.0);
    float diffFill = max(dot(N, fillDir), 0.0);

    vec3 halfKey = normalize(keyDir + V);
    vec3 halfRim = normalize(rimDir + V);
    float specKey = pow(max(dot(N, halfKey), 0.0), 48.0);
    float specRim = pow(max(dot(N, halfRim), 0.0), 26.0);

    // Schlick Fresnel grazing highlight
    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.85);

    // Paper world (graphite-chrome + archival ivory + editorial vermilion glint)
    vec3 paperBase = vec3(0.11, 0.11, 0.105);
    vec3 paperHighlight = vec3(0.95, 0.93, 0.89);
    vec3 paperAccent = vec3(0.84, 0.21, 0.10);

    vec3 paperColor = mix(paperBase, vec3(0.32, 0.31, 0.29), diffKey * 0.75 + diffFill * 0.25);
    paperColor += paperHighlight * specKey * 0.85;
    paperColor = mix(paperColor, paperHighlight, fresnel * 0.62);
    paperColor += paperAccent * (specRim * 0.55 + fresnel * 0.28);

    // Screen world (obsidian glass + silver chrome + phosphor ember aperture glow)
    vec3 screenBase = vec3(0.055, 0.055, 0.07);
    vec3 screenRim = vec3(1.0, 0.34, 0.19);
    vec3 screenCool = vec3(0.55, 0.72, 0.98);

    vec3 screenColor = mix(screenBase, vec3(0.18, 0.19, 0.24), diffKey * 0.7 + diffFill * 0.3);
    screenColor += vec3(0.96, 0.95, 0.92) * specKey * 0.92;
    screenColor += mix(screenCool, screenRim, 0.5 + 0.5 * sin(vLocalPos.y * 3.0 + uTime * 0.8)) * fresnel * 0.85;
    screenColor += screenRim * specRim * 0.65;

    vec3 finalColor = mix(paperColor, screenColor, uThemeMix);

    // Subtle procedural contour lines when Inspector wireframe overlay is active
    if (uWireframe > 0.01) {
      float gridX = smoothstep(0.92, 0.98, abs(sin(vLocalPos.x * 22.0)));
      float gridY = smoothstep(0.92, 0.98, abs(sin(vLocalPos.y * 22.0)));
      float gridZ = smoothstep(0.92, 0.98, abs(sin(vLocalPos.z * 22.0)));
      float contour = clamp(gridX + gridY + gridZ, 0.0, 1.0);
      vec3 wireTint = mix(paperAccent, screenRim, uThemeMix);
      finalColor = mix(finalColor, wireTint, contour * 0.75 * uWireframe);
    }

    // Subtle structural micro-shading along architectural flutes
    finalColor *= 0.96 + 0.04 * (1.0 - vRidge);

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;
