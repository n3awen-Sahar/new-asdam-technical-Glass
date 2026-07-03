"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import GlassTower from "./GlassTower";
import SceneEnvironment from "./SceneEnvironment";
import { useIsMobile } from "@/lib/useMediaQuery";

export default function ShowcaseScene() {
  const mobile = useIsMobile();

  return (
    <Canvas
      dpr={mobile ? [1, 1.2] : [1, 1.5]}
      gl={{ antialias: false, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ position: [4.2, 1.4, 5.4], fov: 40 }}
      className="!absolute inset-0"
    >
      <AdaptiveDpr />
      <color attach="background" args={["#07080a"]} />
      <fog attach="fog" args={["#07080a", 7, 15]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 4]} intensity={10} color="#6fe3e0" distance={16} />
      <pointLight position={[-5, -2, -3]} intensity={6} color="#3689ac" distance={16} />
      <Suspense fallback={null}>
        <SceneEnvironment />
        <GlassTower floorCount={mobile ? 6 : 9} />
        <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={10} blur={2.6} far={4} color="#000000" />
      </Suspense>
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.5} luminanceThreshold={0.25} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
