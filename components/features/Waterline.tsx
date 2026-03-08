"use client";

import { GroupProps, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, Mesh } from "three";

type WaterlineProps = GroupProps & {
  shimmerStrength: number;
};

export function Waterline({ shimmerStrength, ...props }: WaterlineProps) {
  const groupRef = useRef<Group>(null);
  const surfaceRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = 1.65 + Math.sin(t * 1.8) * 0.06;
    }
    if (surfaceRef.current) {
      surfaceRef.current.rotation.z = Math.sin(t * 0.9) * 0.04;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      <mesh ref={surfaceRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.8, 2.8, 24, 24]} />
        <meshPhysicalMaterial
          color="#7CC9FF"
          transparent
          opacity={0.45}
          roughness={0.08}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#4AB5FF"
          emissiveIntensity={shimmerStrength}
        />
      </mesh>
    </group>
  );
}
