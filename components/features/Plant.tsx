"use client";

import { GroupProps, ThreeEvent, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";

export function Plant(props: GroupProps) {
  const plantRef = useRef<Group>(null);
  const draggingRef = useRef(false);
  const targetRef = useRef(0);
  const velocityRef = useRef(0);

  useFrame(({ clock }, delta) => {
    if (!plantRef.current) return;
    const t = clock.getElapsedTime();
    const sway = Math.sin(t * 1.6) * 0.12;
    const spring = targetRef.current - plantRef.current.rotation.z;
    velocityRef.current += spring * 9 * delta;
    velocityRef.current *= 0.88;
    plantRef.current.rotation.z += velocityRef.current * delta + sway * 0.015;

    if (!draggingRef.current) {
      targetRef.current *= 0.96;
    }
  });

  const onPointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    draggingRef.current = true;
  };

  const onPointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!draggingRef.current) return;
    targetRef.current = Math.max(-0.65, Math.min(0.65, targetRef.current + event.movementX * 0.003));
  };

  const onPointerUp = () => {
    draggingRef.current = false;
    targetRef.current *= -0.55;
  };

  return (
    <group
      ref={plantRef}
      {...props}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 1.1, 12]} />
        <meshStandardMaterial color="#2E8A5E" roughness={0.85} />
      </mesh>
      <mesh position={[0.12, 0.92, 0]} rotation={[0, 0, 0.4]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#4CD37A" roughness={0.7} />
      </mesh>
      <mesh position={[-0.18, 1.02, 0]} rotation={[0, 0, -0.6]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#3EB766" roughness={0.7} />
      </mesh>
      <mesh position={[0.24, 1.24, 0]} rotation={[0, 0, 0.35]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color="#47C96F" roughness={0.72} />
      </mesh>
    </group>
  );
}
