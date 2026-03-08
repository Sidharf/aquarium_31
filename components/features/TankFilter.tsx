"use client";

import { Cylinder, Sphere } from "@react-three/drei";
import { GroupProps } from "@react-three/fiber";

type TankFilterProps = GroupProps & {
  isOn: boolean;
  onToggle: () => void;
};

export function TankFilter({ isOn, onToggle, ...props }: TankFilterProps) {
  return (
    <group {...props}>
      <Cylinder args={[0.12, 0.16, 1.8, 20]} position={[0, -0.8, 0]}>
        <meshStandardMaterial color="#9AA3AE" metalness={0.9} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.09, 0.09, 0.4, 20]} position={[0, 0.35, 0]}>
        <meshStandardMaterial color="#B7C0C9" metalness={0.85} roughness={0.18} />
      </Cylinder>
      <Sphere
        args={[0.12, 24, 24]}
        position={[0, 0.62, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
      >
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#FF8A65"}
          metalness={0.35}
          roughness={0.3}
          emissive={isOn ? "#0f382d" : "#441a0f"}
          emissiveIntensity={0.8}
        />
      </Sphere>
    </group>
  );
}
