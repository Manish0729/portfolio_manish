'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, FileText, Download } from 'lucide-react';
import { Project } from '@/data/types';
import Image from 'next/image';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="backdrop-blur-md border rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold" style={{ color: '#EAE6FF' }}>{project.title}</h2>
              <button
                onClick={onClose}
                className="transition-colors" style={{ color: '#EAE6FF' }}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="aspect-video rounded-lg overflow-hidden" style={{ background: 'linear-gradient(135deg, #9D50BB20, #9D50BB20)' }}>
                {project.image ? (
                  // Show actual project image
                  <div className="relative w-full h-full">
                    <Image 
                      src={project.image} 
                      alt={project.title}
                      width={1200}
                      height={675}
                      placeholder="blur"
                      blurDataURL={project.image}
                      className="w-full h-full object-cover object-center"
                      style={{ 
                        objectFit: 'cover',
                        objectPosition: 'center center'
                      }}
                    />
                  </div>
                ) : (
                  // Show placeholder for projects without custom images
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-sm" style={{ color: '#EAE6FF' }}>Project Image Placeholder</div>
                  </div>
                )}
              </div>

              <p className="text-lg leading-relaxed" style={{ color: '#EAE6FF' }}>
                {project.description}
              </p>

              <div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAE6FF' }}>Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-sm border" style={{ backgroundColor: '#1A142D', color: '#EAE6FF', borderColor: '#9D50BB' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <h3 className="text-xl font-semibold" style={{ color: '#EAE6FF' }}>Links & Documents</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* GitHub Link */}
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 hover:shadow-lg"
                    style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="font-medium">GitHub Repository</span>
                  </motion.a>

                  {/* Live Demo Link */}
                  {project.liveDemo && (
                    <motion.a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 hover:shadow-lg"
                      style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span className="font-medium">Live Demo</span>
                    </motion.a>
                  )}

                  {/* Project Report PDF */}
                  {project.projectReport && (
                    <motion.a
                      href={project.projectReport}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 hover:shadow-lg"
                      style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                    >
                      <FileText className="w-5 h-5" />
                      <span className="font-medium">Project Report</span>
                    </motion.a>
                  )}

                  {/* Presentation PDF */}
                  {project.presentation && (
                    <motion.a
                      href={project.presentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 hover:shadow-lg"
                      style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                    >
                      <Download className="w-5 h-5" />
                      <span className="font-medium">Presentation</span>
                    </motion.a>
                  )}
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
