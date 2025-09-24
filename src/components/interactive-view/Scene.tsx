'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Stars, Line, SpotLight, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Vector3 } from 'three';
import { skills, projects } from '@/data';
import { Project } from '@/data/types';
import { Neuron } from './Neuron';
import { CosmicDust } from './CosmicNebula';
import { CentralCore } from './CentralCore';

interface SceneProps {
  onProjectClick?: (project: Project) => void;
  onLoad?: () => void;
}

export default function Scene({ onProjectClick, onLoad }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { } = useThree();

  // Helper to find neuron positions by name
  const getSkillPosition = (name: string): Vector3 => {
    const skill = skills.find(s => s.name === name);
    return skill ? new Vector3(...skill.position) : new Vector3(0, 0, 0);
  };

  // Mouse tracking for dynamic lighting only
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }

    // Update spot light position based on mouse
    if (spotLightRef.current) {
      spotLightRef.current.position.x = mousePosition.x * 5;
      spotLightRef.current.position.y = mousePosition.y * 5;
      spotLightRef.current.position.z = 8;
    }
  });

  // Call onLoad when component mounts
  React.useEffect(() => {
    if (onLoad) {
      const timer = setTimeout(onLoad, 1000); // Give it 1 second to load
      return () => clearTimeout(timer);
    }
  }, [onLoad]);

  return (
    <>
      {/* LIGHTING & EFFECTS */}
            <ambientLight intensity={0.1} />
            <pointLight position={[10, 10, 10]} intensity={0.5} />
      
      {/* Dynamic Spot Light */}
      <SpotLight
        ref={spotLightRef}
        position={[0, 0, 8]}
        angle={0.3}
        penumbra={0.5}
        intensity={0.8}
        color="#ffffff"
        castShadow
      />

      {/* COSMIC BACKGROUND - This makes the background feel infinite */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <CosmicDust />
      
      {/* All your neurons and pathways */}
      <group ref={groupRef}>
        {/* CENTRAL CORE */}
        <CentralCore />
        
        {/* NEURONS (Dynamically created from your data file) */}
        {skills.map(skill => (
          <Neuron key={skill.name} position={skill.position} skillName={skill.name} />
        ))}
        
        {/* PATHWAYS (Dynamically created from your data file) */}
        {projects.map(project => (
          project.tech.length >= 2 && (
            <Line
              key={project.id}
              points={[getSkillPosition(project.tech[0]), getSkillPosition(project.tech[1])]}
              color="white"
              lineWidth={1}
              dashed={false}
              onClick={() => onProjectClick?.(project)}
            />
          )
        ))}
        
        {/* Additional connections for multi-skill projects */}
        {projects.map(project => (
          project.tech.length >= 3 && (
            <Line
              key={`${project.id}-2`}
              points={[getSkillPosition(project.tech[1]), getSkillPosition(project.tech[2])]}
              color="white"
              lineWidth={1}
              dashed={false}
              onClick={() => onProjectClick?.(project)}
            />
          )
        ))}
        
        {projects.map(project => (
          project.tech.length >= 4 && (
            <Line
              key={`${project.id}-3`}
              points={[getSkillPosition(project.tech[2]), getSkillPosition(project.tech[3])]}
              color="white"
              lineWidth={1}
              dashed={false}
              onClick={() => onProjectClick?.(project)}
            />
          )
        ))}
        
        {projects.map(project => (
          project.tech.length >= 5 && (
            <Line
              key={`${project.id}-4`}
              points={[getSkillPosition(project.tech[3]), getSkillPosition(project.tech[4])]}
              color="white"
              lineWidth={1}
              dashed={false}
              onClick={() => onProjectClick?.(project)}
            />
          )
        ))}
      </group>

      {/* Camera controls with auto-rotation */}
      <OrbitControls
        enablePan={false}
        minDistance={15}
        maxDistance={15}
        enableZoom={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />
    </>
  );
}
