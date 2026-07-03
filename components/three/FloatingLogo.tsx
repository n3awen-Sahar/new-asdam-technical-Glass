"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function FloatingLogo({ scale = 2.4 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture("/images/logo.png");

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.position.y = Math.sin(t * 0.6) * 0.18;
      group.current.rotation.y = Math.sin(t * 0.25) * 0.25;
    }
  });

  return (
    <group ref={group} position={[0, 0, 0.4]}>
      <mesh>
        <planeGeometry args={[scale, scale]} />
        <meshBasicMaterial
          map={texture}
          transparent
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, -0.05]} scale={1.5}>
        <planeGeometry args={[scale, scale]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.25}
          toneMapped={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
