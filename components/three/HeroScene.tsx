"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import GlassPanel from "./GlassPanel";
import FloatingLogo from "./FloatingLogo";
import SceneEnvironment from "./SceneEnvironment";
import CameraRig from "./CameraRig";
import { useIsMobile } from "@/lib/useMediaQuery";

const allPanels: {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number, number];
  speed: number;
}[] = [
  { position: [-2.6, 0.6, -1.2], rotation: [0.1, 0.4, 0.15], size: [1.5, 2.1, 0.06], speed: 0.5 },
  { position: [2.7, -0.4, -1.6], rotation: [-0.08, -0.35, -0.1], size: [1.7, 2.4, 0.06], speed: 0.42 },
  { position: [-3.6, -1.1, -2.6], rotation: [0.15, 0.5, 0.05], size: [1.3, 1.8, 0.06], speed: 0.6 },
  { position: [3.5, 1.3, -2.8], rotation: [-0.12, -0.45, -0.08], size: [1.2, 1.6, 0.06], speed: 0.55 },
  { position: [0, 2.2, -3.4], rotation: [0.3, 0.05, 0], size: [2.1, 1.1, 0.06], speed: 0.35 },
  { position: [-1.4, -2.1, -3.1], rotation: [-0.25, 0.2, 0.05], size: [1.8, 1.3, 0.06], speed: 0.48 },
  { position: [1.6, -2.3, -2.2], rotation: [0.2, -0.25, -0.05], size: [1.4, 1.9, 0.06], speed: 0.4 },
];

function SceneContents({ mobile }: { mobile: boolean }) {
  const panels = useMemo(() => (mobile ? allPanels.slice(0, 4) : allPanels), [mobile]);

  return (
    <>
      <color attach="background" args={["#07080a"]} />
      <fog attach="fog" args={["#07080a", 6, 16]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 5]} intensity={12} color="#6fe3e0" distance={14} />
      <pointLight position={[-5, -2, 3]} intensity={8} color="#3689ac" distance={14} />

      <SceneEnvironment />
      <CameraRig intensity={mobile ? 0.4 : 1} />

      <FloatingLogo scale={2.3} />

      {panels.map((p, i) => (
        <GlassPanel key={i} {...p} />
      ))}

      <Sparkles
        count={mobile ? 30 : 70}
        scale={[9, 6, 6]}
        size={1.6}
        speed={0.25}
        opacity={0.5}
        color="#a6f1ee"
      />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.55} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.15} darkness={0.9} />
      </EffectComposer>
    </>
  );
}

export default function HeroScene() {
  const mobile = useIsMobile();

  return (
    <Canvas
      dpr={mobile ? [1, 1.2] : [1, 1.6]}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      className="!absolute inset-0"
    >
      <AdaptiveDpr pixelated={false} />
      <Suspense fallback={null}>
        <SceneContents mobile={mobile} />
      </Suspense>
    </Canvas>
  );
}
