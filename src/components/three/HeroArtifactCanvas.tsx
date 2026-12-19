"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useWorld } from "@/components/providers/WorldProvider";
import { PRISM_FRAGMENT_SHADER, PRISM_VERTEX_SHADER } from "./PrismShaders";
import { ArtifactFallback } from "./ArtifactFallback";
import { clamp, lerp } from "@/lib/utils";

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function MorphingArtifactMesh() {
  const { world, wireframe3D, reducedMotion, telemetryRef } = useWorld();
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.16, 24), []);

  const shaderConfig = useMemo(
    () => ({
      vertexShader: PRISM_VERTEX_SHADER,
      fragmentShader: PRISM_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uThemeMix: { value: 0 },
        uWireframe: { value: 0 },
        uHoverEnergy: { value: 0 },
        uOpacity: { value: 0.94 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
      depthWrite: true,
    }),
    []
  );

  useEffect(() => {
    const mat = materialRef.current;
    return () => {
      geometry.dispose();
      mat?.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const mat = materialRef.current;
    if (!mesh || !mat || document.hidden) return;

    const dt = Math.min(delta, 0.05);
    const scrollProg = clamp(telemetryRef.current.scrollProgress, 0, 1);

    const scrollMorph = clamp((scrollProg - 0.52) / 0.24, 0, 1);
    const targetMorph =
      world === "screen" ? Math.max(scrollMorph, 0.92) : scrollMorph;

    const u = mat.uniforms;
    telemetryRef.current.morphValue = u.uMorph.value;

    const targetTheme = world === "screen" ? 1 : 0;
    const targetWire = wireframe3D ? 1 : 0;

    const prevX = pointerCurrent.current.x;
    const prevY = pointerCurrent.current.y;
    pointerCurrent.current.x = lerp(prevX, pointerTarget.current.x, 1 - Math.exp(-5.5 * dt));
    pointerCurrent.current.y = lerp(prevY, pointerTarget.current.y, 1 - Math.exp(-5.5 * dt));
    const speed = Math.hypot(
      pointerCurrent.current.x - prevX,
      pointerCurrent.current.y - prevY
    );

    u.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    u.uMorph.value = lerp(u.uMorph.value, targetMorph, 1 - Math.exp(-6.0 * dt));
    u.uThemeMix.value = lerp(u.uThemeMix.value, targetTheme, 1 - Math.exp(-5.0 * dt));
    u.uWireframe.value = lerp(u.uWireframe.value, targetWire, 1 - Math.exp(-8.0 * dt));
    u.uHoverEnergy.value = lerp(
      u.uHoverEnergy.value,
      clamp(speed * 18, 0, 1),
      1 - Math.exp(-6.0 * dt)
    );
    (u.uPointer.value as THREE.Vector2).set(
      pointerCurrent.current.x,
      pointerCurrent.current.y
    );

    const isNarrow = viewport.width < 5.5;
    const heroX = isNarrow ? 0.35 : viewport.width * 0.22;
    const midX = isNarrow ? 0.95 : viewport.width * 0.34;
    const studioX = isNarrow ? 0.0 : -viewport.width * 0.22;
    const contactX = isNarrow ? 0.35 : viewport.width * 0.24;

    let targetX = heroX;
    let targetY = isNarrow ? 0.55 : 0.05;
    let targetZ = 0;
    let targetScale = isNarrow ? 0.68 : 1.04;
    let targetOpacity = isNarrow ? 0.32 : 0.88;

    if (scrollProg > 0.14 && scrollProg <= 0.56) {
      const k = clamp((scrollProg - 0.14) / 0.18, 0, 1);
      targetX = lerp(heroX, midX, k);
      targetY = lerp(0.05, -0.15, k);
      targetZ = lerp(0, -1.65, k);
      targetScale = lerp(isNarrow ? 0.68 : 1.04, isNarrow ? 0.48 : 0.72, k);
      targetOpacity = lerp(isNarrow ? 0.32 : 0.88, isNarrow ? 0.18 : 0.38, k);
    } else if (scrollProg > 0.56 && scrollProg <= 0.84) {
      const k = clamp((scrollProg - 0.56) / 0.16, 0, 1);
      targetX = lerp(midX, studioX, k);
      targetY = lerp(-0.15, 0.08, k);
      targetZ = lerp(-1.65, -0.45, k);
      targetScale = lerp(isNarrow ? 0.48 : 0.72, isNarrow ? 0.62 : 0.96, k);
      targetOpacity = lerp(isNarrow ? 0.18 : 0.38, isNarrow ? 0.3 : 0.82, k);
    } else if (scrollProg > 0.84) {
      const k = clamp((scrollProg - 0.84) / 0.12, 0, 1);
      targetX = lerp(studioX, contactX, k);
      targetY = lerp(0.08, -0.25, k);
      targetZ = lerp(-0.45, -1.1, k);
      targetScale = lerp(isNarrow ? 0.62 : 0.96, isNarrow ? 0.55 : 0.82, k);
      targetOpacity = lerp(isNarrow ? 0.3 : 0.82, isNarrow ? 0.24 : 0.52, k);
    }

    mesh.position.x = lerp(mesh.position.x, targetX, 1 - Math.exp(-4.8 * dt));
    mesh.position.y = lerp(mesh.position.y, targetY, 1 - Math.exp(-4.8 * dt));
    mesh.position.z = lerp(mesh.position.z, targetZ, 1 - Math.exp(-4.8 * dt));
    const currentScale = lerp(mesh.scale.x, targetScale, 1 - Math.exp(-5.0 * dt));
    mesh.scale.setScalar(currentScale);
    u.uOpacity.value = lerp(u.uOpacity.value, targetOpacity, 1 - Math.exp(-4.5 * dt));

    const idleSpin = reducedMotion ? 0 : state.clock.elapsedTime * 0.18;
    const targetRotY =
      idleSpin + scrollProg * Math.PI * 2.2 + pointerCurrent.current.x * 0.42;
    const targetRotX =
      0.28 + Math.sin(scrollProg * Math.PI * 2.0) * 0.35 - pointerCurrent.current.y * 0.3;

    mesh.rotation.y = lerp(mesh.rotation.y, targetRotY, 1 - Math.exp(-5.2 * dt));
    mesh.rotation.x = lerp(mesh.rotation.x, targetRotX, 1 - Math.exp(-5.2 * dt));
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <shaderMaterial ref={materialRef} attach="material" args={[shaderConfig]} />
    </mesh>
  );
}

export function HeroArtifactCanvas() {
  const { reducedMotion } = useWorld();
  const [webglReady, setWebglReady] = useState<boolean>(checkWebGLSupport);

  if (!webglReady || reducedMotion) {
    return <ArtifactFallback />;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebglReady(false);
          });
        }}
      >
        <MorphingArtifactMesh />
      </Canvas>
    </div>
  );
}
