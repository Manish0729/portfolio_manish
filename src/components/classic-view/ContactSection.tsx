'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send, CheckCircle, Download, Award, Github, Linkedin, Code } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { profile } from '@/data';
import { GlobeScene } from './GlobeScene';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mock social media stats (you can replace with real API calls)
  const socialStats = {
    githubStars: 150,
    linkedinFollowers: "1000+",
    hackerrankBadges: 25
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send email using our custom API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: '', email: '', message: '' });
        }, 3000);
      } else {
        throw new Error('Failed to send message');
      }
      
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again or contact me directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDownloadVCard = () => {
    // Create vCard content with exact specifications
    const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:MANISH KUMAR
TITLE:AI/ML Engineer & Full-Stack Developer
EMAIL:manishkumar.boss50403@gmail.com
URL;type=github:https://github.com/Manish0729
URL;type=linkedin:https://www.linkedin.com/in/manish-k-7087b529a/
URL;type=hackerrank:https://www.hackerrank.com/profile/manishkumar_bos1
URL;type=leetcode:https://leetcode.com/u/Manish_00073/
ADR:;;702, Sunlight colony 2, Hari Nagar Ashram;South East delhi;Delhi;110014;
END:VCARD`;

    // Create a Blob from the text content
    const blob = new Blob([vCardContent], { type: 'text/vcard' });
    
    // Create a temporary URL for the Blob
    const url = window.URL.createObjectURL(blob);
    
    // Programmatically create a temporary <a> link element
    const a = document.createElement('a');
    
    // Set the link's href and download attributes
    a.href = url;
    a.download = 'Manish_Kumar.vcf';
    
    // Append the link to the document and simulate a click
    document.body.appendChild(a);
    a.click();
    
    // Clean up: remove the temporary link and revoke the URL
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <section id="contact" className="px-4 relative">
      {/* 3D Globe Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas 
          camera={{ position: [0, 0, 8], fov: 60 }} 
          className="w-full h-full"
        >
          <GlobeScene />
        </Canvas>
      </div>
      
      {/* Deep Space Purple overlay */}
      <div className="absolute inset-0 z-10" style={{ backgroundColor: '#0D0B14CC' }}></div>
      
      <div className="max-w-6xl mx-auto relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#EAE6FF' }}>
            Get In Touch
          </h2>
          <p className="text-lg" style={{ color: '#EAE6FF' }}>
            Let&apos;s collaborate and build something amazing together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6" style={{ color: '#EAE6FF' }}>
                Let&apos;s Connect
              </h3>
              <p className="leading-relaxed mb-8" style={{ color: '#EAE6FF' }}>
                I&apos;m always interested in discussing new opportunities, 
                innovative projects, and how we can work together to create 
                impactful solutions.
              </p>
            </div>

            {/* Social Media Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-center p-4 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-lg" 
                style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
              >
                <Github className="w-6 h-6 mx-auto mb-2" style={{ color: '#9D50BB' }} />
                <div className="text-2xl font-bold" style={{ color: '#EAE6FF' }}>{socialStats.githubStars}</div>
                <div className="text-xs" style={{ color: '#EAE6FF' }}>GitHub Stars</div>
              </motion.a>
              
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-center p-4 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-lg" 
                style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
              >
                <Linkedin className="w-6 h-6 mx-auto mb-2" style={{ color: '#9D50BB' }} />
                <div className="text-2xl font-bold" style={{ color: '#EAE6FF' }}>{socialStats.linkedinFollowers}</div>
                <div className="text-xs" style={{ color: '#EAE6FF' }}>LinkedIn Followers</div>
              </motion.a>
              
              <motion.a
                href={profile.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-center p-4 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-lg" 
                style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
              >
                <Award className="w-6 h-6 mx-auto mb-2" style={{ color: '#9D50BB' }} />
                <div className="text-2xl font-bold" style={{ color: '#EAE6FF' }}>{socialStats.hackerrankBadges}</div>
                <div className="text-xs" style={{ color: '#EAE6FF' }}>HackerRank Badges</div>
              </motion.a>
            </div>

            {/* Download Buttons */}
            <div className="space-y-3 mb-8">
              <motion.button
                onClick={handleDownloadVCard}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors"
                style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
              >
                <Download className="w-4 h-4" />
                Download vCard
              </motion.button>
              
              <motion.button
                onClick={() => window.open('/resume/Manish_Kumar_Resume.pdf', '_blank')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors border"
                style={{ backgroundColor: '#1A142D', color: '#EAE6FF', borderColor: '#9D50BB' }}
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </motion.button>
            </div>

            {/* Contact Links */}
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 transition-colors hover:scale-105" style={{ color: '#EAE6FF' }}
              >
                <Mail className="w-5 h-5" />
                {profile.email}
              </a>
              
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:scale-105" style={{ color: '#EAE6FF' }}
              >
                <Github className="w-5 h-5" />
                GitHub Profile
              </a>
              
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:scale-105" style={{ color: '#EAE6FF' }}
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn Profile
              </a>
              
              <a
                href={profile.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:scale-105" style={{ color: '#EAE6FF' }}
              >
                <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundColor: '#9D50BB' }}>
                  <span className="text-xs font-bold" style={{ color: '#EAE6FF' }}>HR</span>
                </div>
                HackerRank Profile
              </a>
              
              {profile.leetcode && (
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:scale-105" style={{ color: '#EAE6FF' }}
                >
                  <Code className="w-5 h-5" />
                  LeetCode Profile
                </a>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="backdrop-blur-sm border rounded-lg p-8" style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
          >
            <h3 className="text-2xl font-semibold mb-6" style={{ color: '#EAE6FF' }}>
              Send a Message
            </h3>
            
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2" style={{ color: '#EAE6FF' }}>
                  Message Sent!
                </h4>
                <p style={{ color: '#EAE6FF' }}>
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block mb-2" style={{ color: '#EAE6FF' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 transition-colors" style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block mb-2" style={{ color: '#EAE6FF' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 transition-colors" style={{ backgroundColor: '#1A142D', borderColor: '#9D50BB', color: '#EAE6FF' }}
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block mb-2" style={{ color: '#EAE6FF' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
        
        {/* Animated Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center py-8 mt-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: '#9D50BB' }}
            />
            <span className="text-sm" style={{ color: '#EAE6FF' }}>
              Built with React & Tailwind CSS
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: '#9D50BB' }}
            />
          </div>
          <p className="text-sm" style={{ color: '#EAE6FF' }}>
            © 2025 Manish Kumar | All rights reserved
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
