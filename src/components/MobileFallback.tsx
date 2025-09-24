'use client';

import { motion } from 'framer-motion';
import { Smartphone, ArrowRight } from 'lucide-react';

export default function MobileFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", damping: 15 }}
          className="mb-8"
        >
          <Smartphone className="w-24 h-24 text-white/60 mx-auto" />
        </motion.div>

        <h1 className="text-4xl font-bold text-white mb-4">
          Mobile Experience
        </h1>
        
        <p className="text-white/80 text-lg mb-8 leading-relaxed">
          For the best experience, please visit this portfolio on a desktop or tablet device. 
          The interactive 3D experience requires more screen space and processing power.
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-3">What you&apos;ll see on desktop:</h2>
            <ul className="text-white/70 space-y-2 text-left">
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Interactive 3D neural network visualization
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Clickable project pathways
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Immersive synaptic mind experience
              </li>
            </ul>
          </div>

          <p className="text-white/60 text-sm">
            You can still view the classic portfolio layout by using the toggle button.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
