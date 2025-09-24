'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface NeuronProps {
  position: [number, number, number];
  skillName: string;
}

// This is our new, "alive" Neuron component
export function Neuron({ position, skillName }: NeuronProps) {
  const meshRef = useRef<THREE.Mesh>(null!);

  // This useFrame hook runs on every single frame
  useFrame((state) => {
    // This creates the gentle "breathing" animation
    const time = state.clock.getElapsedTime();
    const scale = 1 + Math.sin(time) * 0.1; // Scale oscillates between 0.9 and 1.1
    if (meshRef.current) {
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#8E2DE2" // A nice purple color
          emissive="#8E2DE2"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      <Text
        position={[0, 1, 0]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {skillName}
      </Text>
    </group>
  );
}
