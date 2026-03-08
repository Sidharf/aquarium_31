"use client";

import { GroupProps } from "@react-three/fiber";
import { Html } from "@react-three/drei";

export function Shipwreck(props: GroupProps) {
  return (
    <group {...props} rotation={[0.08, 0.4, -0.05]}>
      <mesh>
        <boxGeometry args={[1.7, 0.45, 0.65]} />
        <meshStandardMaterial color="#6F5238" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[-0.48, 0.22, 0]}>
        <boxGeometry args={[0.35, 0.25, 0.62]} />
        <meshStandardMaterial color="#5B4431" roughness={0.9} />
      </mesh>
      <mesh position={[0.4, 0.16, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.46, 12]} />
        <meshStandardMaterial color="#4F3D2B" />
      </mesh>
      <Html transform position={[0.1, 0.08, 0.34]} distanceFactor={5}>
        <div
          style={{
            color: "#0f0f0f",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.03em",
            textTransform: "lowercase",
          }}
        >
          seabench
        </div>
      </Html>
    </group>
  );
}
