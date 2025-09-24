'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#EAE6FF' }}>
            Experience
          </h2>
          <p className="text-lg" style={{ color: '#EAE6FF' }}>
            My journey in AI/ML and software development
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b" style={{ background: 'linear-gradient(to bottom, #9D50BB, #9D50BB)' }}></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative mb-16 pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-6 top-2 w-4 h-4 rounded-full border-4" style={{ backgroundColor: '#9D50BB', borderColor: '#0D0B14' }}></div>

              <div className="space-y-3">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <h3 className="text-xl font-semibold" style={{ color: '#EAE6FF' }}>
                    {exp.title}
                  </h3>
                  <span className="text-sm font-medium" style={{ color: '#EAE6FF' }}>
                    {exp.date}
                  </span>
                </div>
                
                <h4 className="text-lg" style={{ color: '#EAE6FF' }}>
                  {exp.company}
                </h4>
                
                <p className="leading-relaxed" style={{ color: '#EAE6FF' }}>
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
