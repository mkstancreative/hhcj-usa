'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Points for the abstract globe
const DottedGlobe = ({ count = 2000, radius = 2 }) => {
  const points = useRef<THREE.Points>(null);

  // Generate sphere points using spherical coordinates
  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scal = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Golden ratio for even distribution
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      // Add a little bit of noise to make it feel more organic
      // eslint-disable-next-line
      const jitterRadius = radius + (Math.random() - 0.5) * 0.1;

      pos[i * 3] = jitterRadius * Math.cos(theta) * Math.sin(phi);
      pos[i * 3 + 1] = jitterRadius * Math.sin(theta) * Math.sin(phi);
      pos[i * 3 + 2] = jitterRadius * Math.cos(phi);

      // eslint-disable-next-line
      scal[i] = Math.random();
    }
    return [pos, scal];
  }, [count, radius]);

  // Subtle rotation
  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.05;
      points.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
          array={scales}
          count={scales.length}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#87ceeb" /* Sky Blue */
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Abstract connected lines (constellations)
const Constellations = ({ count = 100, radius = 2 }) => {
  const linesRef = useRef<THREE.LineSegments>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 6); // 2 points per line * 3 coords
    const c = new Float32Array(count * 6);

    const color1 = new THREE.Color('#2572de'); // Primary Blue
    const color2 = new THREE.Color('#87ceeb'); // Sky Blue

    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line
      const phi1 = Math.acos(-1 + 2 * Math.random());
      // eslint-disable-next-line
      const theta1 = Math.random() * Math.PI * 2;

      // eslint-disable-next-line
      const r1 = radius + Math.random() * 0.2;
      const x1 = r1 * Math.cos(theta1) * Math.sin(phi1);
      const y1 = r1 * Math.sin(theta1) * Math.sin(phi1);
      const z1 = r1 * Math.cos(phi1);

      // Point 2 (close to point 1)
      // eslint-disable-next-line
      const phi2 = phi1 + (Math.random() - 0.5) * 0.5;
      // eslint-disable-next-line
      const theta2 = theta1 + (Math.random() - 0.5) * 0.5;
      // eslint-disable-next-line
      const r2 = radius + Math.random() * 0.2;
      const x2 = r2 * Math.cos(theta2) * Math.sin(phi2);
      const y2 = r2 * Math.sin(theta2) * Math.sin(phi2);
      const z2 = r2 * Math.cos(phi2);

      pos[i * 6] = x1;
      pos[i * 6 + 1] = y1;
      pos[i * 6 + 2] = z1;
      pos[i * 6 + 3] = x2;
      pos[i * 6 + 4] = y2;
      pos[i * 6 + 5] = z2;

      const mixedColor = i % 2 === 0 ? color1 : color2;

      c[i * 6] = color1.r;
      c[i * 6 + 1] = color1.g;
      c[i * 6 + 2] = color1.b;
      c[i * 6 + 3] = mixedColor.r;
      c[i * 6 + 4] = mixedColor.g;
      c[i * 6 + 5] = mixedColor.b;
    }
    return [pos, c];
  }, [count, radius]);

  useFrame((state, delta) => {
    if (linesRef.current) {
      linesRef.current.rotation.y -= delta * 0.03;
      linesRef.current.rotation.z += delta * 0.01;
    }
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          array={colors}
          count={colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
};

// Interactive container that reacts to mouse
const InteractiveScene = () => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Handle subtle parallax based on mouse movement
  useFrame((state) => {
    // Get normalized mouse coordinates (-1 to 1) from state.pointer
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // Calculate target rotation (subtle limit)
    targetRotation.current.y = mouseX * 0.2;
    targetRotation.current.x = -mouseY * 0.2;

    if (groupRef.current) {
      // Smoothly interpolate current rotation towards target
      groupRef.current.rotation.x +=
        (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y +=
        (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Glow Center */}
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial
          color="#2424ae" // Navy
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <DottedGlobe count={3000} radius={2.2} />
        <Constellations count={150} radius={2.2} />
      </Float>
    </group>
  );
};

export function HeroGlobe() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#87ceeb" />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#2572de"
        />

        <InteractiveScene />

        {/* Enable subtle orbit but disable zoom/pan so it doesn't hijack scroll */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false} // Disable direct rotation to prioritize mouse parallax
        />
      </Canvas>
    </div>
  );
}
