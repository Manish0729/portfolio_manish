'use client';

import Navbar from './Navbar';
import HeroSection from './HeroSection';
import ExperienceTimeline from './ExperienceTimeline';
import ProjectsGrid from './ProjectsGrid';
import SkillsSection from './SkillsSection';
import ContactSection from './ContactSection';

export default function ClassicView() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0D0B14' }}>
      <Navbar />
      
      <main className="relative">
        <HeroSection />
        <ExperienceTimeline />
        <div className="py-16">
          <ProjectsGrid />
        </div>
        <div className="py-16">
          <SkillsSection />
        </div>
        <div className="py-16">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
