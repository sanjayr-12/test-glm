"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useInView } from "motion/react";
import * as THREE from "three";

function Helmet() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      x * 0.5,
      3,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -y * 0.3 - 0.06,
      3,
      delta,
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      Math.sin(t * 0.8) * 0.06,
      3,
      delta,
    );
  });

  return (
    <group ref={group} scale={[1, 1.08, 1.18]} rotation={[0, 0, 0]}>
      {/* Shell — glossy black */}
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <meshPhysicalMaterial
          color="#0a0a0c"
          metalness={0.55}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* Visor — tinted, reflective band across the front */}
      <mesh>
        <sphereGeometry
          args={[1.012, 96, 96, 0, Math.PI, Math.PI / 2 - 0.12, 0.24]}
        />
        <meshPhysicalMaterial
          color="#05060a"
          metalness={0.2}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.6}
          sheen={0.6}
          sheenColor="#3a6df0"
        />
      </mesh>

      {/* Ferrari red pinstripe trim along the lower visor edge */}
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.993, 0.008, 12, 140]} />
        <meshStandardMaterial
          color="#ff2800"
          emissive="#ff2800"
          emissiveIntensity={0.35}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>

      {/* Chin bar — subtle lower-front contour */}
      <mesh position={[0, -0.34, 0.34]} rotation={[0.35, 0, 0]}>
        <sphereGeometry
          args={[0.5, 48, 48, 0, Math.PI, Math.PI / 2 - 0.18, 0.36]}
        />
        <meshPhysicalMaterial
          color="#0c0c0f"
          metalness={0.5}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.14}
          envMapIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <spotLight
        position={[-5, 4, 2]}
        angle={0.5}
        penumbra={1}
        intensity={20}
        color="#ff3a1a"
      />

      <Helmet />

      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#000000"]} />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 3, 2]}
          scale={[7, 3, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          position={[-3, 1, 2]}
          scale={[3, 4, 1]}
          color="#ff2800"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[3, -1, 2]}
          scale={[3, 4, 1]}
          color="#7e8bff"
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          position={[0, 0, 5]}
          scale={[2, 2, 1]}
          color="#ffffff"
        />
      </Environment>
    </>
  );
}

export default function HelmetCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "120px" });

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 5], fov: 35 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
