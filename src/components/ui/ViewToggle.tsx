'use client';

import { motion } from 'framer-motion';
import { Brain, Monitor } from 'lucide-react';
import Link from 'next/link';

interface ViewToggleProps {
  viewMode: 'interactive' | 'classic';
  showSwitchToInteractive?: boolean;
}

export default function ViewToggle({ viewMode, showSwitchToInteractive = true }: ViewToggleProps) {
  const href = viewMode === 'classic' ? '/synaptic-entry' : '/classic';
  
  return (
    <Link href={href}>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed top-6 left-14 z-50 bg-black/20 backdrop-blur-md border border-white/20 rounded-full p-3 hover:bg-black/40 transition-all duration-300 group"
      >
      <motion.div
        animate={{ rotate: viewMode === 'interactive' ? 0 : 180 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {viewMode === 'interactive' ? (
          <Brain className="w-6 h-6 text-white" />
        ) : (
          <Monitor className="w-6 h-6 text-white" />
        )}
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-white text-sm font-semibold opacity-100 text-center"
        style={{ zIndex: 9999, lineHeight: '1.8', minWidth: '200px' }}
      >
        Switch to {showSwitchToInteractive ? 'Interactive' : 'Classic'}<br />View
      </motion.div>
      </motion.button>
    </Link>
  );
}

