"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export default function GlassTower({ floorCount = 9 }: { floorCount?: number }) {
  const group = useRef<THREE.Group>(null);

  const floors = useMemo(
    () =>
      Array.from({ length: floorCount }).map((_, i) => {
        const t = i / (floorCount - 1);
        const width = 2.4 - t * 1.5;
        const depth = 2.4 - t * 1.5;
        const height = 0.42;
        const twist = i * 0.32;
        const y = i * (height + 0.05) - 2;
        return { width, depth, height, twist, y, key: i };
      }),
    [floorCount]
  );

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group ref={group}>
      {floors.map((f) => (
        <RoundedBox
          key={f.key}
          args={[f.width, f.height, f.depth]}
          radius={0.02}
          smoothness={3}
          position={[0, f.y, 0]}
          rotation={[0, f.twist, 0]}
        >
          <MeshTransmissionMaterial
            thickness={0.5}
            roughness={0.06}
            transmission={1}
            ior={1.45}
            chromaticAberration={0.06}
            anisotropy={0.4}
            distortion={0.08}
            distortionScale={0.2}
            temporalDistortion={0.05}
            clearcoat={1}
            clearcoatRoughness={0.08}
            attenuationDistance={1.4}
            attenuationColor="#8bc4dc"
            color="#eef8f8"
            resolution={256}
            samples={1}
            background={new THREE.Color("#07080a")}
          />
        </RoundedBox>
      ))}
      <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color="#0d0f12" roughness={0.35} metalness={0.6} />
      </mesh>
    </group>
  );
}
