'use client';

import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '@/data/types';

interface HoverablePathwayProps {
  points: [THREE.Vector3, THREE.Vector3];
  project: Project;
  onProjectClick?: (project: Project) => void;
}

export function HoverablePathway({ points, project, onProjectClick }: HoverablePathwayProps) {
  const [isHovered, setIsHovered] = useState(false);
  const lineRef = useRef<THREE.Line>(null);
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  // Animation frame for glow effect
  useFrame((state) => {
    if (materialRef.current) {
      if (isHovered) {
        // Create a pulsing glow effect with faster animation
        const pulse = Math.sin(state.clock.getElapsedTime() * 6) * 0.5 + 0.5;
        const intensity = 0.4 + pulse * 0.6; // Range from 0.4 to 1.0
        
        // Bright purple/blue glow when hovered
        materialRef.current.color.setRGB(
          0.9 + pulse * 0.1, // Red component (bright purple)
          0.7 + pulse * 0.3, // Green component  
          1.0 // Blue component (bright blue)
        );
        materialRef.current.opacity = intensity;
        materialRef.current.transparent = true;
      } else {
        // Return to normal white color with subtle glow
        materialRef.current.color.setRGB(1, 1, 1);
        materialRef.current.opacity = 0.5;
        materialRef.current.transparent = true;
      }
    }
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      lineWidth={isHovered ? 4 : 1.5}
      dashed={false}
      onClick={() => onProjectClick?.(project)}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      <lineBasicMaterial
        ref={materialRef}
        color="white"
        transparent
        opacity={0.5}
      />
    </Line>
  );
}
