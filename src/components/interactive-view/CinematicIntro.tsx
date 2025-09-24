'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { gsap } from 'gsap';

interface CinematicIntroProps {
  onComplete?: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const { camera } = useThree();

  useEffect(() => {
    const targetPosition = { x: 0, y: 0, z: 15 };

    // Start camera from a dramatic angle
    camera.position.set(20, 10, 30);
    camera.lookAt(0, 0, 0);

    // Create cinematic timeline
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      }
    });

    // Camera movement sequence
    tl.to(camera.position, {
      duration: 2,
      x: targetPosition.x,
      y: targetPosition.y,
      z: targetPosition.z,
      ease: "power2.inOut"
    })
    .to(camera.rotation, {
      duration: 1.5,
      x: 0,
      y: 0,
      z: 0,
      ease: "power2.out"
    }, "-=1");

    // Cleanup
    return () => {
      tl.kill();
    };
  }, [camera, onComplete]);

  return null; // This component only handles camera animation
}
