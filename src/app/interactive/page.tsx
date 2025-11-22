'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ViewToggle from '@/components/ui/ViewToggle';
import ProjectModal from '@/components/ui/ProjectModal';
import InteractiveView from '@/components/interactive-view/InteractiveView';
import { Project } from '@/data/types';

export default function InteractivePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#0D0B14' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <InteractiveView onProjectClick={handleProjectClick} />
        <ViewToggle 
          viewMode="interactive" 
          showSwitchToInteractive={false}
        />
      </motion.div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

