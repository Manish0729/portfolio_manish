'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

export function CentralCore() {
  const coreRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      // Slow, majestic rotation
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }

    if (innerRef.current) {
      // Counter-rotation for inner core
      innerRef.current.rotation.y = -state.clock.elapsedTime * 0.5;
    }

    if (outerRef.current) {
      // Breathing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
      outerRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={coreRef} position={[0, 0, 0]}>
      {/* Outer Core - Large, glowing sphere */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
          transparent
          opacity={0.6}
          toneMapped={false}
        />
      </mesh>

      {/* Inner Core - Dense, bright center */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>

      {/* Core Label */}
      <Text
        position={[0, -2, 0]}
        fontSize={0.3}
        color="#8b5cf6"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        CORE
      </Text>

      {/* Energy Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.8, 32]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.2, 2.5, 32]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

