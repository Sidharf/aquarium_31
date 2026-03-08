"use client";

import { GroupProps, ThreeEvent, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { blueFishMotion } from "@/data/mock";

export function BlueFish(props: GroupProps) {
  const fishRef = useRef<Group>(null);
  const wiggleTimeRef = useRef(0);

  useFrame(({ clock }, delta) => {
    if (!fishRef.current) return;
    const t = clock.getElapsedTime();
    wiggleTimeRef.current = Math.max(0, wiggleTimeRef.current - delta);
    const isWiggling = wiggleTimeRef.current > 0;
    const wriggle = isWiggling ? Math.sin(t * 30) * 0.22 : Math.sin(t * 4) * 0.06;
    const x = Math.sin(t * blueFishMotion.speed) * blueFishMotion.horizontalRange * 0.45;
    const y = Math.sin(t * (blueFishMotion.speed + 0.18)) * blueFishMotion.verticalRange * 0.55;
    const z = Math.cos(t * (blueFishMotion.speed + 0.07)) * blueFishMotion.depthRange * 0.55;

    fishRef.current.position.set(x, y, z);
    fishRef.current.rotation.y = Math.cos(t * blueFishMotion.speed) * 1.2;
    fishRef.current.rotation.z = wriggle;
  });

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    wiggleTimeRef.current = 3;
  };

  return (
    <group ref={fishRef} {...props} onClick={onClick}>
      <mesh>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#1F4B8E" roughness={0.32} metalness={0.14} />
      </mesh>
      <mesh position={[0.34, 0, 0]}>
        <coneGeometry args={[0.2, 0.35, 16]} />
        <meshStandardMaterial color="#FFC95A" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <coneGeometry args={[0.11, 0.18, 12]} />
        <meshStandardMaterial color="#FFC95A" />
      </mesh>
      <mesh position={[0.08, 0.05, 0.22]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.08, 0.05, -0.22]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.1, 0.05, 0.255]}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.1, 0.05, -0.255]}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
