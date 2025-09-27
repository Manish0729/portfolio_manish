'use client';

import { motion } from 'framer-motion';
import { Brain, Sparkles, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface EntryScreenProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onEnter: () => void;
}

export function EntryScreen({ title, subtitle, buttonText, onEnter }: EntryScreenProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Predefined positions to avoid hydration issues
  const particlePositions = [
    { left: 10, top: 20, delay: 0, duration: 2.5 },
    { left: 80, top: 15, delay: 0.5, duration: 3 },
    { left: 30, top: 60, delay: 1, duration: 2.8 },
    { left: 70, top: 80, delay: 1.5, duration: 3.2 },
    { left: 50, top: 30, delay: 0.8, duration: 2.7 },
    { left: 20, top: 70, delay: 1.2, duration: 3.1 },
    { left: 90, top: 40, delay: 0.3, duration: 2.9 },
    { left: 40, top: 10, delay: 1.8, duration: 2.6 },
    { left: 60, top: 90, delay: 0.7, duration: 3.3 },
    { left: 15, top: 50, delay: 1.3, duration: 2.4 },
    { left: 85, top: 25, delay: 0.9, duration: 2.8 },
    { left: 25, top: 85, delay: 1.6, duration: 3.0 },
    { left: 75, top: 55, delay: 0.4, duration: 2.7 },
    { left: 35, top: 35, delay: 1.1, duration: 3.1 },
    { left: 65, top: 65, delay: 0.6, duration: 2.9 },
    { left: 45, top: 5, delay: 1.4, duration: 2.5 },
    { left: 55, top: 45, delay: 0.2, duration: 3.2 },
    { left: 5, top: 75, delay: 1.7, duration: 2.6 },
    { left: 95, top: 95, delay: 0.1, duration: 2.8 },
    { left: 12, top: 40, delay: 1.9, duration: 3.0 },
  ];

  return (
    <motion.div 
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {isClient && particlePositions.map((pos, i) => (
          <motion.div
            key={`particle-${pos.left}-${pos.top}`}
            className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="text-center z-10">
        {/* Brain Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring", damping: 15 }}
          className="mb-8"
        >
          <Brain className="w-24 h-24 text-purple-400 mx-auto" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-4"
          style={{
            background: 'linear-gradient(to right, #A855F7, #E9D5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-xl md:text-2xl text-purple-300 mb-8"
        >
          {subtitle}
        </motion.p>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="space-y-4 mb-12"
        >
          <div className="flex items-center justify-center gap-2 text-white/80">
            <Sparkles className="w-5 h-5" />
            <span>Click on pathways to explore projects</span>
          </div>
          
          <div className="text-white/60 text-sm">
            Experience the fusion of AI/ML expertise and creative visualization
          </div>
        </motion.div>

        {/* Enter Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          onClick={onEnter}
          className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto"
        >
          <span className="text-lg font-semibold">{buttonText}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {isClient && [...Array(10)].map((_, i) => (
          <motion.div
            key={`floating-particle-${i}`}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${particlePositions[i % particlePositions.length].left}%`,
              top: `${particlePositions[i % particlePositions.length].top}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + (i * 0.2),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
