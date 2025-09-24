'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Stars } from '@react-three/drei';
import Scene from './Scene';
import LoadingSpinner from '../ui/LoadingSpinner';
import { Project } from '@/data/types';

interface InteractiveViewProps {
  onProjectClick?: (project: Project) => void;
}

export default function InteractiveView({ onProjectClick }: InteractiveViewProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          {/* Cosmic Background */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          
          <Scene onProjectClick={onProjectClick} onLoad={() => setIsLoaded(true)} />
          
          <EffectComposer>
            <Bloom 
              intensity={1.0}
              luminanceThreshold={0.1}
              luminanceSmoothing={0.9}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
      {!isLoaded && <LoadingSpinner />}
    </div>
  );
}
