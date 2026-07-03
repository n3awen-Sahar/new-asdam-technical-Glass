"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig({ intensity = 1 }: { intensity?: number }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  // Mutating the camera/object3D inside useFrame is the standard, documented
  // react-three-fiber animation pattern — it runs outside React's render
  // cycle, so this is not a React state/purity violation.
  /* eslint-disable react-hooks/immutability */
  useFrame(() => {
    const targetX = pointer.x * 0.9 * intensity;
    const targetY = pointer.y * 0.5 * intensity;

    camera.position.x += (targetX - camera.position.x) * 0.025;
    camera.position.y += (targetY - camera.position.y) * 0.025;
    camera.position.z += (7.5 - camera.position.z) * 0.02;

    target.current.set(pointer.x * 0.4, pointer.y * 0.2, 0);
    camera.lookAt(target.current);
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}
