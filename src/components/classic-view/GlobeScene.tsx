'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Rotating Earth-like globe with city lights
function Globe() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Main Earth sphere */}
      <Sphere args={[2, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#1a4a6b" 
          metalness={0.1} 
          roughness={0.8}
        />
      </Sphere>
      
      {/* City lights overlay */}
      <Sphere args={[2.01, 64, 64]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#000000"
          transparent
          opacity={0.7}
        />
      </Sphere>
      
      {/* City lights texture simulation */}
      {Array.from({ length: 50 }, (_, i) => {
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = 2 * Math.PI * Math.random();
        const radius = 2.02;
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#ffffff" 
              emissiveIntensity={0.8}
            />
          </mesh>
        );
      })}
      
      {/* Atmospheric glow */}
      <Sphere args={[2.1, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#4a90e2" 
          transparent 
          opacity={0.1}
        />
      </Sphere>
    </group>
  );
}

// Abstract ribbons around the globe
function AbstractRibbons() {
  const ribbonsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ribbonsRef.current) {
      ribbonsRef.current.rotation.y = -state.clock.elapsedTime * 0.2;
      ribbonsRef.current.children.forEach((child, index) => {
        if (child instanceof THREE.Mesh) {
          child.position.y = Math.sin(state.clock.elapsedTime + index) * 0.3;
        }
      });
    }
  });

  return (
    <group ref={ribbonsRef}>
      {/* Ribbon 1 */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[3, 0.1, 8, 100]} />
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Ribbon 2 */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.2, 0.08, 8, 100]} />
        <meshStandardMaterial 
          color="#6366f1" 
          emissive="#6366f1" 
          emissiveIntensity={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>
      
      {/* Ribbon 3 */}
      <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, Math.PI / 4]}>
        <torusGeometry args={[2.8, 0.06, 8, 100]} />
        <meshStandardMaterial 
          color="#a855f7" 
          emissive="#a855f7" 
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export function GlobeScene() {
  return (
    <>
      {/* Space environment */}
      <Environment preset="night" />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, 3, -5]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[0, 2, 3]} intensity={0.3} color="#00ff88" />
      
      {/* Globe and ribbons */}
      <Globe />
      <AbstractRibbons />
      
      {/* Camera controls */}
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}
