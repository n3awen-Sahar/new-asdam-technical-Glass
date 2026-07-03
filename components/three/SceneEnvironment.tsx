"use client";

import { Environment, Lightformer } from "@react-three/drei";

export default function SceneEnvironment() {
  return (
    <Environment resolution={128}>
      <group>
        <Lightformer
          form="rect"
          intensity={5}
          color="#eaffff"
          position={[0, 4, -6]}
          scale={[12, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color="#6fe3e0"
          position={[-7, 1, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[7, 3.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color="#3689ac"
          position={[7, -1, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[7, 3.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={4}
          color="#ffffff"
          position={[0, -5, 4]}
          scale={6}
        />
        <Lightformer
          form="circle"
          intensity={2}
          color="#a6f1ee"
          position={[0, 0, 6]}
          scale={4}
        />
      </group>
    </Environment>
  );
}
