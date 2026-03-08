"use client";

import { GroupProps, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { orangeFishMotion } from "@/data/mock";

export function OrangeFish(props: GroupProps) {
  const fishRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!fishRef.current) return;
    const t = clock.getElapsedTime();
    const x = 1.75 + Math.sin(t * orangeFishMotion.speed) * orangeFishMotion.horizontalRange * 0.3;
    const y = -1.7 + Math.sin(t * (orangeFishMotion.speed + 0.2)) * orangeFishMotion.verticalRange * 0.35;
    const z = -0.3 + Math.cos(t * (orangeFishMotion.speed + 0.1)) * orangeFishMotion.depthRange * 0.25;
    fishRef.current.position.set(x, y, z);
    fishRef.current.rotation.y = Math.sin(t * orangeFishMotion.speed) * 0.8 + Math.PI;
    fishRef.current.rotation.z = Math.sin(t * 2.5) * 0.08;
  });

  return (
    <group ref={fishRef} {...props}>
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#F47C2F" roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh position={[-0.17, 0, 0]}>
        <boxGeometry args={[0.09, 0.24, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.04, 0, 0]}>
        <boxGeometry args={[0.08, 0.24, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.22, 0, 0]}>
        <coneGeometry args={[0.15, 0.2, 12]} />
        <meshStandardMaterial color="#F47C2F" />
      </mesh>
    </group>
  );
}
