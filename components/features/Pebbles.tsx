"use client";

import { GroupProps } from "@react-three/fiber";
import { pebblePalette } from "@/data/mock";

const pebbles = Array.from({ length: 45 }, (_, index) => ({
  x: -2.6 + (index % 15) * 0.35,
  z: -0.7 + Math.floor(index / 15) * 0.5,
  radius: 0.1 + ((index * 7) % 10) / 100,
  color: pebblePalette[index % pebblePalette.length],
}));

export function Pebbles(props: GroupProps) {
  return (
    <group {...props}>
      {pebbles.map((pebble, index) => (
        <mesh key={`${pebble.x}-${pebble.z}-${index}`} position={[pebble.x, -2.2, pebble.z]} scale={[1.25, 0.45, 1]}>
          <sphereGeometry args={[pebble.radius, 14, 14]} />
          <meshStandardMaterial color={pebble.color} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}
