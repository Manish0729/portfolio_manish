'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';

export function CosmicNebula() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Slow rotation for cosmic movement
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.01;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.005;
      
      // Gentle floating motion
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
    }
  });

  return (
    <Plane
      ref={meshRef}
      args={[50, 50]}
      position={[0, 0, -20]}
      rotation={[0, 0, 0]}
    >
      <meshBasicMaterial
        color="#4a1a96"
        transparent
        opacity={0.1}
        side={THREE.DoubleSide}
      />
    </Plane>
  );
}

export function CosmicDust() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  // Create random points for cosmic dust
  const points = [];
  for (let i = 0; i < 1000; i++) {
    const x = (Math.random() - 0.5) * 100;
    const y = (Math.random() - 0.5) * 100;
    const z = (Math.random() - 0.5) * 100;
    points.push(x, y, z);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(points), 3));

  return (
    <points ref={pointsRef}>
      <primitive object={geometry} />
      <pointsMaterial
        color="#8b5cf6"
        size={0.1}
        transparent
        opacity={0.3}
        sizeAttenuation={true}
      />
    </points>
  );
}
