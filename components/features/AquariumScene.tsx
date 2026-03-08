"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { sceneTuning } from "@/data/mock";
import { BlueFish } from "@/components/features/BlueFish";
import { OrangeFish } from "@/components/features/OrangeFish";
import { Pebbles } from "@/components/features/Pebbles";
import { Plant } from "@/components/features/Plant";
import { Shipwreck } from "@/components/features/Shipwreck";
import { TankFilter } from "@/components/features/TankFilter";
import { Waterline } from "@/components/features/Waterline";

function Bubbles() {
  const points = useMemo(
    () =>
      Array.from({ length: sceneTuning.bubbleCount }, (_, i) => ({
        x: -2.8 + (i % 11) * 0.54,
        z: -1.1 + (i % 7) * 0.37,
        yStart: -2 + (i % 9) * 0.22,
        speed: 0.35 + (i % 6) * 0.08,
        size: 0.02 + (i % 4) * 0.01,
      })),
    [],
  );

  useFrame(({ clock, scene }) => {
    const t = clock.getElapsedTime();
    scene.children
      .filter((child) => child.name.startsWith("bubble-"))
      .forEach((bubble, i) => {
        const p = points[i];
        if (!p) return;
        bubble.position.y = -2 + ((p.yStart + t * p.speed) % 3.6);
      });
  });

  return (
    <group>
      {points.map((point, index) => (
        <mesh
          key={`bubble-${index}`}
          name={`bubble-${index}`}
          position={[point.x, point.yStart, point.z]}
        >
          <sphereGeometry args={[point.size, 10, 10]} />
          <meshPhysicalMaterial color="#C6EEFF" transparent opacity={0.65} roughness={0.05} transmission={1} />
        </mesh>
      ))}
    </group>
  );
}

function TankGlass() {
  return (
    <>
      <mesh position={[0, -0.15, -1.45]}>
        <boxGeometry args={[6, 4.3, 0.07]} />
        <meshPhysicalMaterial color="#95D8FF" transparent opacity={0.18} roughness={0.06} transmission={1} />
      </mesh>
      <mesh position={[0, -0.15, 1.45]}>
        <boxGeometry args={[6, 4.3, 0.07]} />
        <meshPhysicalMaterial color="#95D8FF" transparent opacity={0.1} roughness={0.06} />
      </mesh>
      <mesh position={[-3.02, -0.15, 0]}>
        <boxGeometry args={[0.07, 4.3, 3]} />
        <meshPhysicalMaterial color="#8FCFEF" transparent opacity={0.1} />
      </mesh>
      <mesh position={[3.02, -0.15, 0]}>
        <boxGeometry args={[0.07, 4.3, 3]} />
        <meshPhysicalMaterial color="#8FCFEF" transparent opacity={0.1} />
      </mesh>
      <mesh position={[0, -2.33, 0]}>
        <boxGeometry args={[6.05, 0.16, 3.05]} />
        <meshStandardMaterial color="#2A3C4A" roughness={0.55} metalness={0.2} />
      </mesh>
    </>
  );
}

export function AquariumScene() {
  const [filterOn, setFilterOn] = useState(true);
  const [scumProgress, setScumProgress] = useState(0);

  const updateScum = (enabled: boolean) => {
    setScumProgress((prev) => {
      if (enabled) return Math.max(0, prev - 0.03);
      return Math.min(1, prev + 0.01);
    });
  };

  const scumStyle: CSSProperties = {
    opacity: scumProgress * 0.72,
    background:
      "radial-gradient(circle at 20% 20%, rgba(120,160,40,0.44), rgba(72,102,16,0.68) 55%, rgba(43,64,8,0.74))",
    mixBlendMode: "multiply",
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      updateScum(filterOn);
    }, 100);
    return () => window.clearInterval(id);
  }, [filterOn]);

  return (
    <section className="aquarium-shell">
      <header className="aquarium-header">
        <h1>Aquarium S1</h1>
        <p>Interactive fish tank benchmark scene (localhost only)</p>
      </header>

      <div className="aquarium-stage">
        <Canvas camera={{ position: [0, 0, 7.4], fov: 48 }}>
          <color attach="background" args={["#081622"]} />
          <fog attach="fog" args={["#08212f", 8, 18]} />
          <ambientLight intensity={0.65} />
          <spotLight position={[0, 6.5, 3]} angle={0.42} penumbra={0.6} intensity={3.2} color="#9ED7FF" />
          <pointLight position={[-2.2, 0.8, 1]} intensity={1.5} color="#5DA9FF" />
          <pointLight position={[2.2, -1.5, 0]} intensity={0.9} color="#4CD3A1" />

          <TankGlass />
          <Waterline shimmerStrength={sceneTuning.shimmerStrength} />
          <Bubbles />
          <TankFilter
            position={[-2.5, 1.05, 1]}
            isOn={filterOn}
            onToggle={() => setFilterOn((enabled) => !enabled)}
          />
          <BlueFish />
          <OrangeFish />
          <Shipwreck position={[-1.8, -1.75, -0.2]} />
          <Plant position={[2.25, -1.68, 0.3]} />
          <Pebbles />

          <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.12} />
        </Canvas>

        <div className="scum-overlay" style={scumStyle} />

        <button
          className={`filter-toggle ${filterOn ? "on" : "off"}`}
          onClick={() => setFilterOn((enabled) => !enabled)}
          type="button"
        >
          Filter {filterOn ? "ON" : "OFF"}
        </button>
      </div>

      <footer className="aquarium-footer">
        <p>Blue fish reacts to clicks for 3 seconds, plant can be dragged and released elastically.</p>
      </footer>
    </section>
  );
}
