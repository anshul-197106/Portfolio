"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks/useTheme";

// Animated particle field
function ParticleField({ isDark }: { isDark: boolean }) {
  const count = 2000;
  const mesh = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25;

      const t = Math.random();
      if (isDark) {
        col[i * 3] = 0.54 + t * 0.0;
        col[i * 3 + 1] = 0.36 + t * 0.35;
        col[i * 3 + 2] = 0.97 - t * 0.14;
      } else {
        // Softer pastel tones for light mode
        col[i * 3] = 0.4 + t * 0.15;
        col[i * 3 + 1] = 0.25 + t * 0.25;
        col[i * 3 + 2] = 0.85 - t * 0.1;
      }
    }
    return [pos, col];
  }, [isDark]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isDark ? 0.04 : 0.03}
        vertexColors
        transparent
        opacity={isDark ? 0.8 : 0.35}
        sizeAttenuation
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Morphing Sphere with distortion
function MorphingSphere({ isDark }: { isDark: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.15;
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={mesh} args={[isDark ? 1.8 : 1.2, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color={isDark ? "#8B5CF6" : "#C4B5FD"}
          attach="material"
          distort={isDark ? 0.4 : 0.3}
          speed={2}
          roughness={0.2}
          metalness={isDark ? 0.8 : 0.2}
          transparent
          opacity={isDark ? 0.15 : 0.03}
          wireframe={!isDark}
        />
      </Sphere>
    </Float>
  );
}

// Orbiting rings
function OrbitRing({
  radius,
  speed,
  color,
  thickness,
  isDark,
}: {
  radius: number;
  speed: number;
  color: string;
  thickness: number;
  isDark: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * speed) * 0.5 + 0.8;
      ringRef.current.rotation.z = state.clock.elapsedTime * speed * 0.3;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={isDark ? 0.12 : 0.06}
        wireframe
      />
    </mesh>
  );
}

// Mouse-responsive camera
function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.1) * 0.5;
    camera.position.y = Math.cos(t * 0.1) * 0.3;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 1 : 0.3 }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.3 : 0.5} />
          <pointLight
            position={[10, 10, 10]}
            intensity={isDark ? 0.5 : 0.3}
            color={isDark ? "#8B5CF6" : "#A78BFA"}
          />
          <pointLight
            position={[-10, -10, -5]}
            intensity={isDark ? 0.3 : 0.15}
            color={isDark ? "#06B6D4" : "#67E8F9"}
          />

          <ParticleField isDark={isDark} />
          <MorphingSphere isDark={isDark} />
          <OrbitRing
            radius={3}
            speed={0.3}
            color={isDark ? "#8B5CF6" : "#C4B5FD"}
            thickness={0.02}
            isDark={isDark}
          />
          <OrbitRing
            radius={4}
            speed={0.2}
            color={isDark ? "#06B6D4" : "#A5F3FC"}
            thickness={0.015}
            isDark={isDark}
          />
          <OrbitRing
            radius={5}
            speed={0.15}
            color={isDark ? "#EC4899" : "#F9A8D4"}
            thickness={0.01}
            isDark={isDark}
          />

          {isDark && (
            <Stars
              radius={50}
              depth={50}
              count={1000}
              factor={3}
              saturation={0.5}
              fade
              speed={0.5}
            />
          )}

          <CameraRig />
        </Suspense>
      </Canvas>
    </div>
  );
}
