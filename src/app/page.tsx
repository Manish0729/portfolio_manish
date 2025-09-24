'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ViewToggle from '@/components/ui/ViewToggle';
import ProjectModal from '@/components/ui/ProjectModal';
import { EntryScreen } from '@/components/ui/EntryScreen';
import InteractiveView from '@/components/interactive-view/InteractiveView';
import ClassicView from '@/components/classic-view/ClassicView';
import { Project } from '@/data/types';

export default function Home() {
  const [viewMode, setViewMode] = useState<'interactive' | 'classic'>('interactive');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExperienceStarted, setIsExperienceStarted] = useState(false);

  const toggleView = () => {
    setViewMode(prev => prev === 'interactive' ? 'classic' : 'interactive');
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleEnterExperience = () => {
    setIsExperienceStarted(true);
  };

  // Show entry screen first
  if (!isExperienceStarted) {
    return <EntryScreen onEnter={handleEnterExperience} />;
  }

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#0D0B14' }}>
      <AnimatePresence mode="wait">
        {viewMode === 'interactive' ? (
          <motion.div
            key="interactive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <InteractiveView onProjectClick={handleProjectClick} />
          </motion.div>
        ) : (
          <motion.div
            key="classic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ClassicView />
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Toggle */}
      <ViewToggle viewMode={viewMode} onToggle={toggleView} />

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}