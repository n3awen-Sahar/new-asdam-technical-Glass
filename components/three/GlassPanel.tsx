"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number, number];
  speed?: number;
  floatRange?: number;
  tint?: string;
  radius?: number;
};

export default function GlassPanel({
  position,
  rotation = [0, 0, 0],
  size = [1.6, 2.2, 0.06],
  speed = 1,
  floatRange = 0.25,
  tint = "#eaf6f7",
  radius = 0.035,
}: Props) {
  const ref = useRef<THREE.Mesh>(null);
  // A stable per-instance random phase offset for the float animation below —
  // computed once and never used in render output, so it's safe to derive
  // from Math.random() here.
  // eslint-disable-next-line react-hooks/purity
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + seed;
    const mesh = ref.current;
    if (!mesh) return;
    mesh.position.y = position[1] + Math.sin(t) * floatRange;
    mesh.position.x = position[0] + Math.cos(t * 0.6) * floatRange * 0.4;
    mesh.rotation.z = rotation[2] + Math.sin(t * 0.5) * 0.06;
    mesh.rotation.x = rotation[0] + Math.cos(t * 0.4) * 0.045;
    mesh.rotation.y = rotation[1] + Math.sin(t * 0.3) * 0.05;
  });

  return (
    <RoundedBox
      ref={ref}
      args={size}
      radius={radius}
      smoothness={4}
      position={position}
      rotation={rotation}
    >
      <MeshTransmissionMaterial
        thickness={0.35}
        roughness={0.04}
        transmission={1}
        ior={1.5}
        chromaticAberration={0.045}
        anisotropy={0.25}
        distortion={0.12}
        distortionScale={0.25}
        temporalDistortion={0.08}
        clearcoat={1}
        clearcoatRoughness={0.1}
        attenuationDistance={1.2}
        attenuationColor="#bfe1ee"
        color={tint}
        resolution={256}
        samples={1}
        background={new THREE.Color("#07080a")}
      />
    </RoundedBox>
  );
}
