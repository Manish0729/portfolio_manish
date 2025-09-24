'use client';

import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Code } from 'lucide-react';
import { profile } from '@/data';

export default function HeroSection() {
  return (
    <section id="home" className="h-screen w-full relative">
      
      {/* Your 2D content (text, buttons) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold drop-shadow-2xl"
            style={{ 
              background: 'linear-gradient(to right, #9D50BB, #5A2C8A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl font-medium drop-shadow-lg" style={{ color: '#EAE6FF' }}
          >
            {profile.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg max-w-3xl mx-auto leading-relaxed drop-shadow-lg" style={{ color: '#EAE6FF' }}
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="/resume/Manish_Kumar_Resume.pdf"
              download="Manish_Kumar_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 border backdrop-blur-sm" style={{ backgroundColor: '#1A142D', color: '#EAE6FF', borderColor: '#9D50BB' }}
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            
            <a
              href={profile.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
            >
              <div className="w-4 h-4 bg-white rounded flex items-center justify-center">
                <span className="text-green-600 text-xs font-bold">HR</span>
              </div>
              HackerRank
            </a>
            
            {profile.leetcode && (
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
              >
                <Code className="w-4 h-4" />
                LeetCode
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="pt-8"
          >
            <div className="text-base drop-shadow-lg" style={{ color: '#EAE6FF' }}>
              📍 {profile.location}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
