"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks/useTheme";

// DNA-like helix for skills
function SkillsHelix({ isDark }: { isDark: boolean }) {
  const group = useRef<THREE.Group>(null);
  const count = 30;

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 4;
        const y = (i / count) * 8 - 4;
        const x1 = Math.cos(angle) * 2;
        const z1 = Math.sin(angle) * 2;
        const x2 = Math.cos(angle + Math.PI) * 2;
        const z2 = Math.sin(angle + Math.PI) * 2;

        const color1 = isDark
          ? (i % 2 === 0 ? "#8B5CF6" : "#06B6D4")
          : (i % 2 === 0 ? "#C4B5FD" : "#A5F3FC");
        const color2 = isDark
          ? (i % 2 === 0 ? "#06B6D4" : "#EC4899")
          : (i % 2 === 0 ? "#A5F3FC" : "#F9A8D4");

        return (
          <group key={i}>
            <mesh position={[x1, y, z1]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color={color1}
                emissive={color1}
                emissiveIntensity={isDark ? 0.5 : 0.2}
                transparent
                opacity={isDark ? 1 : 0.5}
              />
            </mesh>
            <mesh position={[x2, y, z2]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color={color2}
                emissive={color2}
                emissiveIntensity={isDark ? 0.5 : 0.2}
                transparent
                opacity={isDark ? 1 : 0.5}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function SkillsScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.4 : 0.15 }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.3 : 0.5} />
          <pointLight position={[5, 5, 5]} intensity={isDark ? 0.5 : 0.3} color={isDark ? "#8B5CF6" : "#A78BFA"} />
          <SkillsHelix isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Floating geometric shapes for About section
function FloatingGeometry({ isDark }: { isDark: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[-3, 1, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.6, 0]} />
          <MeshDistortMaterial
            color={isDark ? "#8B5CF6" : "#C4B5FD"}
            distort={0.3}
            speed={3}
            transparent
            opacity={isDark ? 0.3 : 0.12}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5} position={[3, -1, -1]}>
        <mesh>
          <octahedronGeometry args={[0.7, 0]} />
          <MeshWobbleMaterial
            color={isDark ? "#06B6D4" : "#A5F3FC"}
            factor={0.4}
            speed={2}
            transparent
            opacity={isDark ? 0.25 : 0.1}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.6} floatIntensity={1} position={[0, 2, -2]}>
        <mesh>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color={isDark ? "#EC4899" : "#F9A8D4"}
            transparent
            opacity={isDark ? 0.2 : 0.08}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={2} position={[-2, -2, 1]}>
        <mesh>
          <tetrahedronGeometry args={[0.4, 0]} />
          <MeshDistortMaterial
            color={isDark ? "#F59E0B" : "#FCD34D"}
            distort={0.2}
            speed={4}
            transparent
            opacity={isDark ? 0.2 : 0.08}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

export function AboutScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.5 : 0.2 }}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.4 : 0.6} />
          <pointLight position={[5, 5, 5]} intensity={isDark ? 0.4 : 0.2} color={isDark ? "#8B5CF6" : "#A78BFA"} />
          <pointLight position={[-5, -5, -5]} intensity={isDark ? 0.3 : 0.15} color={isDark ? "#06B6D4" : "#67E8F9"} />
          <FloatingGeometry isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Animated constellation for projects
function Constellation({ isDark }: { isDark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const count = 40;

  const [positions, linePositions] = (() => {
    const pos = new Float32Array(count * 3);
    const lines: number[] = [];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 3) {
          lines.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
          lines.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
        }
      }
    }

    return [pos, new Float32Array(lines)];
  })();

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const pointColor = isDark ? "#8B5CF6" : "#A78BFA";
  const lineColor = isDark ? "#8B5CF6" : "#C4B5FD";

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={isDark ? 0.08 : 0.06}
          color={pointColor}
          transparent
          opacity={isDark ? 0.6 : 0.25}
          sizeAttenuation
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color={lineColor} transparent opacity={isDark ? 0.1 : 0.04} />
      </lineSegments>
    </group>
  );
}

export function ProjectsScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.4 : 0.15 }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <Constellation isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Flowing wave mesh for Contact
function WaveMesh({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.PlaneGeometry;
      const positions = geometry.attributes.position;

      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const z =
          Math.sin(x * 0.5 + state.clock.elapsedTime) * 0.3 +
          Math.cos(y * 0.5 + state.clock.elapsedTime * 0.8) * 0.2;
        positions.setZ(i, z);
      }
      positions.needsUpdate = true;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 4, 0, 0]} position={[0, -2, -3]}>
      <planeGeometry args={[20, 20, 40, 40]} />
      <meshStandardMaterial
        color={isDark ? "#8B5CF6" : "#C4B5FD"}
        transparent
        opacity={isDark ? 0.08 : 0.03}
        wireframe
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function ContactScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.5 : 0.15 }}
    >
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.3 : 0.5} />
          <pointLight position={[5, 5, 5]} intensity={isDark ? 0.3 : 0.15} color={isDark ? "#8B5CF6" : "#A78BFA"} />
          <WaveMesh isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Rotating wireframe globe for Education
function WireframeGlobe({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <Float speed={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[3, 24, 24]} />
        <meshBasicMaterial
          color={isDark ? "#06B6D4" : "#A5F3FC"}
          transparent
          opacity={isDark ? 0.06 : 0.03}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export function EducationScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.5 : 0.2 }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.3 : 0.5} />
          <WireframeGlobe isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Floating trophy/achievement particles
function AchievementParticles({ isDark }: { isDark: boolean }) {
  const group = useRef<THREE.Group>(null);

  const darkColors = ["#8B5CF6", "#06B6D4", "#EC4899", "#F59E0B"];
  const lightColors = ["#C4B5FD", "#A5F3FC", "#F9A8D4", "#FCD34D"];

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
  });

  const colors = isDark ? darkColors : lightColors;

  return (
    <group ref={group}>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 3 + Math.random();
        return (
          <Float key={i} speed={1 + Math.random()} floatIntensity={1 + Math.random()}>
            <mesh
              position={[
                Math.cos(angle) * radius,
                (Math.random() - 0.5) * 4,
                Math.sin(angle) * radius,
              ]}
            >
              <icosahedronGeometry args={[0.15, 0]} />
              <meshStandardMaterial
                color={colors[i % 4]}
                emissive={colors[i % 4]}
                emissiveIntensity={isDark ? 0.8 : 0.3}
                transparent
                opacity={isDark ? 0.5 : 0.25}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export function AchievementsScene() {
  const isDark = useTheme();

  return (
    <div
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none", opacity: isDark ? 0.4 : 0.15 }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.4 : 0.6} />
          <pointLight position={[3, 3, 3]} intensity={isDark ? 0.4 : 0.2} color={isDark ? "#F59E0B" : "#FCD34D"} />
          <AchievementParticles isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}
