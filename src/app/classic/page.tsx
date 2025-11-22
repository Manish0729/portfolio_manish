'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ViewToggle from '@/components/ui/ViewToggle';
import ProjectModal from '@/components/ui/ProjectModal';
import ClassicView from '@/components/classic-view/ClassicView';
import { Project } from '@/data/types';

export default function ClassicPage() {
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
        <ClassicView onProjectClick={handleProjectClick} />
        <ViewToggle 
          viewMode="classic" 
          showSwitchToInteractive={true}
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




















