'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Professional abstract lines and geometric shapes
function AbstractLines() {
  const linesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  // Create professional geometric patterns
  const linePoints = [
    // Central cross pattern
    [[-3, 0, 0], [3, 0, 0]],
    [[0, -2, 0], [0, 2, 0]],
    [[0, 0, -2], [0, 0, 2]],
    
    // Diagonal lines
    [[-2, -1, -1], [2, 1, 1]],
    [[-2, 1, -1], [2, -1, 1]],
    [[-2, -1, 1], [2, 1, -1]],
    [[-2, 1, 1], [2, -1, -1]],
    
    // Outer ring lines
    [[-2.5, 0, 0], [-2.5, 1.5, 0]],
    [[2.5, 0, 0], [2.5, 1.5, 0]],
    [[0, 0, -2.5], [1.5, 0, -2.5]],
    [[0, 0, 2.5], [1.5, 0, 2.5]],
    
    // Vertical accent lines
    [[-1, -1.5, 0], [-1, 1.5, 0]],
    [[1, -1.5, 0], [1, 1.5, 0]],
    [[0, -1.5, -1], [0, 1.5, -1]],
    [[0, -1.5, 1], [0, 1.5, 1]],
  ];

  return (
    <group ref={linesRef}>
      {linePoints.map((points, index) => (
        <Line
          key={`desk-line-${index}`}
          points={[new THREE.Vector3(...points[0]), new THREE.Vector3(...points[1])]}
          color="#8b5cf6"
          lineWidth={2}
          transparent
          opacity={0.8}
        />
      ))}
    </group>
  );
}

// Floating geometric shapes
function GeometricShapes() {
  const shapesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (shapesRef.current) {
      shapesRef.current.children.forEach((child, index) => {
        if (child instanceof THREE.Mesh) {
          child.position.y = Math.sin(state.clock.elapsedTime + index) * 0.5;
          child.rotation.y = state.clock.elapsedTime * (0.5 + index * 0.1);
        }
      });
    }
  });

  return (
    <group ref={shapesRef}>
      {/* Floating cubes */}
      <mesh position={[-2, 0, -2]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      <mesh position={[2, 0, -2]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#6366f1" 
          emissive="#6366f1" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      <mesh position={[-2, 0, 2]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#a855f7" 
          emissive="#a855f7" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      <mesh position={[2, 0, 2]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* Central sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

// Professional grid pattern
function GridPattern() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  const gridLines = [];
  const gridSize = 4;
  const gridSpacing = 0.5;

  // Horizontal grid lines
  for (let i = -gridSize; i <= gridSize; i += gridSpacing) {
    gridLines.push([
      [-gridSize, -0.1, i],
      [gridSize, -0.1, i]
    ]);
  }

  // Vertical grid lines
  for (let i = -gridSize; i <= gridSize; i += gridSpacing) {
    gridLines.push([
      [i, -0.1, -gridSize],
      [i, -0.1, gridSize]
    ]);
  }

  return (
    <group ref={gridRef}>
      {gridLines.map((points, index) => (
        <Line
          key={`grid-line-${index}`}
          points={[new THREE.Vector3(...points[0]), new THREE.Vector3(...points[1])]}
          color="#4c1d95"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
}

export function DeskScene() {
  return (
    <>
      {/* Professional lighting */}
      <Environment preset="city" />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#ffffff" />
      <pointLight position={[-5, 3, -5]} intensity={0.4} color="#8b5cf6" />
      <pointLight position={[0, 2, 3]} intensity={0.3} color="#6366f1" />
      
      {/* Professional abstract elements */}
      <AbstractLines />
      <GeometricShapes />
      <GridPattern />
      
      {/* Dynamic controls with enhanced rotation */}
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </>
  );
}