'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ViewToggle from '@/components/ui/ViewToggle';
import ProjectModal from '@/components/ui/ProjectModal';
import { EntryScreen } from '@/components/ui/EntryScreen';
import InteractiveView from '@/components/interactive-view/InteractiveView';
import ClassicView from '@/components/classic-view/ClassicView';
import { Project } from '@/data/types';

export default function Home() {
  const [appState, setAppState] = useState<'classicEntry' | 'classicView' | 'synapticEntry' | 'synapticView'>('classicEntry');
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

  // Handle navigation from case studies
  useEffect(() => {
    // Check URL parameters to see if we're coming from a case study
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('from') === 'case-study') {
      setAppState('classicView');
      // Clean up the URL parameter
      window.history.replaceState({}, '', '/');
    }
  }, []);

  const handleClassicEntry = () => {
    setAppState('classicView');
  };

  const handleSynapticEntry = () => {
    setAppState('synapticView');
  };

  const handleSwitchToInteractive = () => {
    setAppState('synapticEntry');
  };

  const handleSwitchToClassic = () => {
    setAppState('classicView');
  };

  // Render based on appState
  const renderContent = () => {
    switch (appState) {
      case 'classicEntry':
        return (
          <motion.div
            key="classicEntry"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <EntryScreen
              title="Manish Kumar"
              subtitle="Crafting intelligent experiences where data meets design."
              buttonText="Begin"
              onEnter={handleClassicEntry}
            />
          </motion.div>
        );
      case 'classicView':
        return (
          <motion.div
            key="classic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ClassicView />
            <ViewToggle 
              viewMode="classic" 
              onToggle={handleSwitchToInteractive}
              showSwitchToInteractive={true}
            />
          </motion.div>
        );
      case 'synapticEntry':
        return (
          <motion.div
            key="synapticEntry"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <EntryScreen
              title="The Synaptic Mind"
              subtitle="Where skills become projects, and ideas become reality. An interactive exploration."
              buttonText="Enter the Mindscape"
              onEnter={handleSynapticEntry}
            />
          </motion.div>
        );
      case 'synapticView':
        return (
          <motion.div
            key="interactive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <InteractiveView onProjectClick={handleProjectClick} />
            <ViewToggle 
              viewMode="interactive" 
              onToggle={handleSwitchToClassic}
              showSwitchToInteractive={false}
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#0D0B14' }}>
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}