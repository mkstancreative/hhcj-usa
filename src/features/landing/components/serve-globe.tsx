'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Glowing Location Marker
const LocationMarker = ({
  position,
  color = '#5bb8e8',
}: {
  position: [number, number, number];
  color?: string;
}) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.scale.setScalar(
        1 + Math.sin(clock.getElapsedTime() * 4) * 0.2,
      );
    }
  });

  return (
    <mesh position={position} ref={ref}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />

      {/* Glow effect */}
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.3}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </mesh>
  );
};

// Abstract Wireframe/Dotted Globe
const AbstractGlobe = ({ radius = 2.5 }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05; // Slow rotation
    }
  });

  // Rough coordinates for markers mapped to sphere surface
  const markers = useMemo(() => {
    return [
      // Houston / Gulf Coast general area
      new THREE.Vector3().setFromSphericalCoords(
        radius,
        Math.PI / 3,
        -Math.PI / 4,
      ),
      // Florida
      new THREE.Vector3().setFromSphericalCoords(
        radius,
        Math.PI / 2.8,
        -Math.PI / 5,
      ),
      // DC
      new THREE.Vector3().setFromSphericalCoords(
        radius,
        Math.PI / 4,
        -Math.PI / 6,
      ),
      // And a few random decorative ones
      new THREE.Vector3().setFromSphericalCoords(
        radius,
        Math.PI / 1.5,
        Math.PI / 2,
      ),
      new THREE.Vector3().setFromSphericalCoords(radius, Math.PI / 2, Math.PI),
    ];
  }, [radius]);

  return (
    <group ref={groupRef}>
      {/* Outer Glow Sphere */}
      <Sphere args={[radius, 32, 32]}>
        <meshBasicMaterial
          color="#0f3278"
          transparent
          opacity={0.15}
          wireframe
        />
      </Sphere>

      {/* Inner Solid Core */}
      <Sphere args={[radius * 0.98, 32, 32]}>
        <meshPhysicalMaterial
          color="#061230"
          emissive="#0a2255"
          emissiveIntensity={0.5}
          roughness={0.7}
          metalness={0.8}
        />
      </Sphere>

      {/* Grid Lines */}
      <Sphere args={[radius + 0.02, 16, 8]}>
        <meshBasicMaterial
          color="#3a9ed4"
          transparent
          opacity={0.1}
          wireframe
        />
      </Sphere>

      {/* Location Markers */}
      {markers.map((pos, i) => (
        <LocationMarker
          key={i}
          position={[pos.x, pos.y, pos.z]}
          color={i < 3 ? '#87ceeb' : '#3a9ed4'}
        />
      ))}
    </group>
  );
};

export function ServeGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#87ceeb" />
      <directionalLight
        position={[-10, -10, -5]}
        intensity={1}
        color="#3a9ed4"
      />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1.5}>
        <group rotation={[0.2, 0, 0.1]}>
          <AbstractGlobe radius={2.5} />
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}
