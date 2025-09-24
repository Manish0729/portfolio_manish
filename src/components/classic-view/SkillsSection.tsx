'use client';

import { motion } from 'framer-motion';
import { skills } from '@/data';
import { useState } from 'react';
import OpenCVLogo from '@/components/ui/OpenCVLogo';
import YOLOv5Logo from '@/components/ui/YOLOv5Logo';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = ['All', 'AI/ML', 'Frontend', 'Backend', 'Tools'];
  
  // Enhanced skills data with categories only
  const enhancedSkills = skills.map(skill => {
    const skillLower = skill.name.toLowerCase();
    
    // Determine category
    let category = 'Tools';
    if (skillLower.includes('python') || skillLower.includes('tensorflow') || skillLower.includes('pytorch') || 
        skillLower.includes('scikit') || skillLower.includes('opencv') || skillLower.includes('pandas') ||
        skillLower.includes('numpy') || skillLower.includes('yolo') || skillLower.includes('nlp') ||
        skillLower.includes('machine') || skillLower.includes('deep') || skillLower.includes('ai') ||
        skillLower.includes('ml') || skillLower.includes('keras')) {
      category = 'AI/ML';
    } else if (skillLower.includes('react') || skillLower.includes('next') || skillLower.includes('javascript') ||
               skillLower.includes('typescript') || skillLower.includes('html') || skillLower.includes('css') ||
               skillLower.includes('tailwind') || skillLower.includes('three') || skillLower.includes('framer')) {
      category = 'Frontend';
    } else if (skillLower.includes('node') || skillLower.includes('express') || skillLower.includes('mongodb') ||
               skillLower.includes('postgresql') || skillLower.includes('firebase') || skillLower.includes('api') ||
               skillLower.includes('rest') || skillLower.includes('graphql')) {
      category = 'Backend';
    }

    return {
      ...skill,
      category
    };
  });

  const filteredSkills = enhancedSkills.filter(skill => 
    activeCategory === 'All' || skill.category === activeCategory
  );

  const renderSkillIcon = (skillName: string) => {
    if (skillName === 'OpenCV') {
      return <OpenCVLogo />;
    } else if (skillName === 'YOLOv5') {
      return <YOLOv5Logo />;
    } else {
      // Find the original icon from skills data
      const originalSkill = skills.find(s => s.name === skillName);
      return (
        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform relative z-10">
          {originalSkill?.icon || '💻'}
        </div>
      );
    }
  };


  return (
    <section id="skills" className="px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#EAE6FF' }}>
            Skills & Technologies
          </h2>
          <p className="text-base mb-8 opacity-80" style={{ color: '#9D50BB' }}>
            Technologies I work with to build amazing solutions
          </p>
          
          {/* Skills Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ backgroundColor: 'rgba(157, 80, 187, 0.2)', border: '1px solid #9D50BB' }}
          >
            <span className="text-blue-400">⚡</span>
            <span className="text-sm font-semibold" style={{ color: '#EAE6FF' }}>
              Technical Expertise
            </span>
          </motion.div>
          
          {/* Category Filter */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? 'shadow-lg scale-105' 
                    : 'hover:scale-105'
                }`}
                style={{
                  backgroundColor: activeCategory === category ? '#9D50BB' : '#1A142D',
                  color: '#EAE6FF',
                  borderColor: '#9D50BB',
                  border: '1px solid'
                }}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
          key={activeCategory}
        >
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 }
              }}
              whileHover={{ 
                y: -8,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="backdrop-blur-sm border rounded-lg p-8 text-center transition-all duration-300 group cursor-pointer relative overflow-hidden"
              style={{ 
                transformStyle: 'preserve-3d', 
                backgroundColor: '#1A142D', 
                borderColor: '#9D50BB',
                boxShadow: hoveredSkill === skill.name ? '0 10px 30px rgba(157, 80, 187, 0.3)' : '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {/* Subtle background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
              
              <div className="mb-4 group-hover:scale-110 transition-transform relative z-10">
                {renderSkillIcon(skill.name)}
              </div>
              
              <h3 className="text-xl font-semibold transition-colors" style={{ color: '#EAE6FF' }}>
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
        
        {filteredSkills.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg" style={{ color: '#EAE6FF' }}>
              No skills found in the {activeCategory} category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
