'use client';

import { motion } from 'framer-motion';
import { Star, GitFork, Users, User, Heart, FileText } from 'lucide-react';
import { projects } from '@/data';
import { Project } from '@/data/types';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  // Like system state
  const [likeCount, setLikeCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // GitHub star system state
  const [starCount, setStarCount] = useState(0);
  const [hasStarred, setHasStarred] = useState(false);
  const [isStarLoading, setIsStarLoading] = useState(true);

  const getProjectIcon = (title: string) => {
    if (title.includes('AI') || title.includes('Safety')) return '🤖';
    if (title.includes('Customer') || title.includes('Churn')) return '📊';
    if (title.includes('SMS') || title.includes('Spam')) return '📱';
    if (title.includes('Language') || title.includes('Translation')) return '🌐';
    if (title.includes('Gesture') || title.includes('Hand')) return '👋';
    if (title.includes('News') || title.includes('Summarizer')) return '📰';
    if (title.includes('Weather') || title.includes('Forecast')) return '🌤️';
    if (title.includes('Chat') || title.includes('Real-time')) return '💬';
    if (title.includes('City') || title.includes('Explorer')) return '🏙️';
    if (title.includes('Portfolio') || title.includes('3D')) return '🎨';
    return '💻';
  };

  const getProjectCategory = (title: string) => {
    if (title.includes('AI') || title.includes('Safety') || title.includes('Gesture') || title.includes('Language')) return 'AI/ML';
    if (title.includes('Customer') || title.includes('Churn') || title.includes('News')) return 'Data Science';
    if (title.includes('Weather') || title.includes('Chat') || title.includes('Portfolio')) return 'Full-Stack';
    return 'AI/ML';
  };

  const getProjectRole = (title: string) => {
    return title.includes('Safety') ? 'Team Lead' : 'Solo Developer';
  };

  const getProjectOutcome = (title: string) => {
    if (title.includes('Safety')) return '🏆 1st Place Winner - IIT Delhi Hackathon';
    if (title.includes('Customer')) return '📈 15% reduction in churn prediction accuracy';
    if (title.includes('SMS')) return '🎯 98% spam detection accuracy';
    return '✅ Successfully deployed and maintained';
  };

  // Use static GitHub stats from project data
  const githubStats = project.githubStats || { stars: 0, forks: 0 };

  // Initialize like system and GitHub stars
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Initialize likes
        const likedKey = `liked_${project.id}`;
        const userHasLiked = localStorage.getItem(likedKey) === 'true';
        setHasLiked(userHasLiked);

        // Fetch current like count from API
        const likeResponse = await fetch(`/api/likes/${project.id}`);
        if (likeResponse.ok) {
          const likeData = await likeResponse.json();
          console.log(`Fetched like count for ${project.id}:`, likeData.likeCount);
          
          const storedCount = localStorage.getItem(`count_${project.id}`);
          if (likeData.likeCount === 0 && storedCount && parseInt(storedCount, 10) > 0) {
            console.log(`Using stored count for ${project.id}:`, storedCount);
            setLikeCount(parseInt(storedCount, 10));
          } else {
            setLikeCount(likeData.likeCount || 0);
          }
        } else {
          console.error(`Failed to fetch like count for ${project.id}:`, likeResponse.status);
          const storedCount = localStorage.getItem(`count_${project.id}`);
          if (storedCount) {
            setLikeCount(parseInt(storedCount, 10));
          }
        }

        // Initialize GitHub stars
        const starredKey = `starred_${project.id}`;
        const userHasStarred = localStorage.getItem(starredKey) === 'true';
        setHasStarred(userHasStarred);

        // Extract repo name from GitHub URL
        if (project.github) {
          const repoMatch = project.github.match(/github\.com\/([^\/]+\/[^\/]+)/);
          if (repoMatch) {
            const repoName = repoMatch[1];
            
            // Fetch live star count from GitHub API
            const starResponse = await fetch(`/api/github-stars?repo=${repoName}`);
            if (starResponse.ok) {
              const starData = await starResponse.json();
              console.log(`Fetched GitHub stars for ${repoName}:`, starData.stars);
              setStarCount(starData.stars || 0);
            } else {
              console.error(`Failed to fetch GitHub stars for ${repoName}:`, starResponse.status);
              // Fallback to static data
              setStarCount(project.githubStats?.stars || 0);
            }
          } else {
            // Fallback to static data if GitHub URL format is unexpected
            setStarCount(project.githubStats?.stars || 0);
          }
        } else {
          // No GitHub URL, use static data
          setStarCount(project.githubStats?.stars || 0);
        }
      } catch (error) {
        console.error('Error initializing data:', error);
        // Fallback to static data
        const storedCount = localStorage.getItem(`count_${project.id}`);
        if (storedCount) {
          setLikeCount(parseInt(storedCount, 10));
        }
        setStarCount(project.githubStats?.stars || 0);
      } finally {
        setIsLoading(false);
        setIsStarLoading(false);
      }
    };

    initializeData();
  }, [project.id, project.github, project.githubStats]);

  // Handle like/unlike button click (toggle functionality)
  const handleLike = async () => {
    const likedKey = `liked_${project.id}`;
    const countKey = `count_${project.id}`;
    
    console.log(`Toggle like for ${project.id}: current hasLiked = ${hasLiked}, current count = ${likeCount}`);
    
    try {
      if (!hasLiked) {
        // User is LIKING the project
        // Optimistic update - increment
        setLikeCount(prev => prev + 1);
        setHasLiked(true);

        // Update localStorage
        localStorage.setItem(likedKey, 'true');

        // Send POST request to increment like count
        const response = await fetch(`/api/likes/${project.id}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          // Revert optimistic update if request failed
          setLikeCount(prev => prev - 1);
          setHasLiked(false);
          localStorage.removeItem(likedKey);
          console.error('Failed to like project');
        } else {
          // Update with actual count from server
          const data = await response.json();
          console.log(`Liked project ${project.id}, new count:`, data.likeCount);
          setLikeCount(data.likeCount);
          localStorage.setItem(countKey, data.likeCount.toString());
        }
      } else {
        // User is UNLIKING the project
        // Optimistic update - decrement
        setLikeCount(prev => Math.max(prev - 1, 0));
        setHasLiked(false);

        // Remove from localStorage
        localStorage.removeItem(likedKey);

        // Send POST request to decrement like count
        const response = await fetch(`/api/unlike/${project.id}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          // Revert optimistic update if request failed
          setLikeCount(prev => prev + 1);
          setHasLiked(true);
          localStorage.setItem(likedKey, 'true');
          console.error('Failed to unlike project');
        } else {
          // Update with actual count from server
          const data = await response.json();
          console.log(`Unliked project ${project.id}, new count:`, data.likeCount);
          setLikeCount(data.likeCount);
          localStorage.setItem(countKey, data.likeCount.toString());
        }
      }
    } catch (error) {
      // Revert optimistic update if request failed
      if (!hasLiked) {
        // Revert like action
        setLikeCount(prev => prev - 1);
        setHasLiked(false);
        localStorage.removeItem(likedKey);
      } else {
        // Revert unlike action
        setLikeCount(prev => prev + 1);
        setHasLiked(true);
        localStorage.setItem(likedKey, 'true');
      }
      console.error('Error toggling like:', error);
    }
  };

  // Handle star/unstar button click (toggle functionality)
  const handleStar = async () => {
    const starredKey = `starred_${project.id}`;
    
    console.log(`Toggle star for ${project.id}: current hasStarred = ${hasStarred}, current count = ${starCount}`);
    
    try {
      if (!hasStarred) {
        // User is STARRING the project
        // Optimistic update - increment
        setStarCount(prev => prev + 1);
        setHasStarred(true);

        // Update localStorage
        localStorage.setItem(starredKey, 'true');

        // Note: In a real implementation, you would make a PUT request to GitHub API
        // For portfolio purposes, we'll simulate the action
        console.log(`Starred project ${project.id}`);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
      } else {
        // User is UNSTARRING the project
        // Optimistic update - decrement
        setStarCount(prev => Math.max(prev - 1, 0));
        setHasStarred(false);

        // Remove from localStorage
        localStorage.removeItem(starredKey);

        // Note: In a real implementation, you would make a DELETE request to GitHub API
        // For portfolio purposes, we'll simulate the action
        console.log(`Unstarred project ${project.id}`);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      // Revert optimistic update if request failed
      if (!hasStarred) {
        // Revert star action
        setStarCount(prev => prev - 1);
        setHasStarred(false);
        localStorage.removeItem(starredKey);
      } else {
        // Revert unstar action
        setStarCount(prev => prev + 1);
        setHasStarred(true);
        localStorage.setItem(starredKey, 'true');
      }
      console.error('Error toggling star:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ 
        y: -15,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="backdrop-blur-sm border rounded-lg overflow-hidden transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-2xl h-full flex flex-col project-card"
      style={{ transformStyle: 'preserve-3d', backgroundColor: '#1A142D', borderColor: '#9D50BB' }}
    >
      {/* Project Image/Icon */}
      <div className="aspect-video flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #9D50BB20, #9D50BB20)' }}>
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
          // Show icon for projects without custom images
          <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">
            {getProjectIcon(project.title)}
          </div>
        )}
        {/* Category Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#9D50BB', color: '#EAE6FF' }}>
          {getProjectCategory(project.title)}
        </div>
        
        {/* Major Project Award Badge */}
        {project.isMajor && project.award && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: 'rgba(255, 215, 0, 0.9)', color: '#1A142D' }}>
            {project.award}
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold transition-colors" style={{ color: '#EAE6FF' }}>
            {project.title}
          </h3>
          <div className="flex items-center gap-1 text-xs" style={{ color: '#EAE6FF' }}>
            {project.id === 'ai-safety-system' ? <Users className="w-3 h-3" /> : <User className="w-3 h-3" />}
            <span>{getProjectRole(project.title)}</span>
          </div>
        </div>
        
        <p className="mb-4 leading-relaxed text-sm flex-grow" style={{ color: '#EAE6FF' }}>
          {project.description}
        </p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded text-xs border" style={{ backgroundColor: '#1A142D', color: '#EAE6FF', borderColor: '#9D50BB' }}
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: '#1A142D', color: '#EAE6FF' }}>
              +{project.tech.length - 4} more
            </span>
          )}
        </div>

        {/* GitHub Stats and Like Button */}
        <div className="flex items-center justify-between mb-4 text-xs" style={{ color: '#EAE6FF' }}>
          <div className="flex items-center gap-4">
            {/* Interactive Star Button */}
            <motion.button
              onClick={handleStar}
              disabled={isStarLoading}
              whileHover={{ scale: isStarLoading ? 1 : 1.1 }}
              whileTap={{ scale: isStarLoading ? 1 : 0.95 }}
              className="flex items-center gap-1 px-2 py-1 rounded-md transition-all duration-200 hover:bg-white/5"
              style={{
                opacity: isStarLoading ? 0.6 : 1,
                cursor: isStarLoading ? 'default' : 'pointer'
              }}
            >
              <Star 
                className={`w-3 h-3 transition-all duration-200 ${
                  hasStarred 
                    ? 'fill-yellow-400 text-yellow-400' 
                    : 'text-gray-400 hover:text-yellow-400'
                }`}
                fill={hasStarred ? 'currentColor' : 'none'}
                stroke={hasStarred ? 'currentColor' : 'currentColor'}
              />
              <span className="text-xs font-medium">
                {isStarLoading ? '...' : starCount}
              </span>
            </motion.button>
            
            <div className="flex items-center gap-1">
              <GitFork className="w-3 h-3" />
              <span>{githubStats.forks}</span>
            </div>
          </div>
          
          {/* Subtle Like Button */}
          <motion.button
            onClick={handleLike}
            disabled={isLoading}
            whileHover={{ scale: isLoading ? 1 : 1.1 }}
            whileTap={{ scale: isLoading ? 1 : 0.95 }}
            className="flex items-center gap-1 px-2 py-1 rounded-md transition-all duration-200 hover:bg-white/5"
            style={{
              opacity: isLoading ? 0.6 : 1,
              cursor: isLoading ? 'default' : 'pointer'
            }}
          >
            <Heart 
              className={`w-3 h-3 transition-all duration-200 ${
                hasLiked 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-gray-400 hover:text-red-400'
              }`}
              fill={hasLiked ? 'currentColor' : 'none'}
              stroke={hasLiked ? 'currentColor' : 'currentColor'}
            />
            <span className="text-xs font-medium">
              {isLoading ? '...' : likeCount}
            </span>
          </motion.button>
        </div>

        {/* Outcome */}
        <div className="mb-4 p-2 rounded text-xs" style={{ backgroundColor: '#1A142D', color: '#EAE6FF' }}>
          {getProjectOutcome(project.title)}
        </div>

        {/* Case Study Button for Major Projects */}
        {(project.id === 'ai-safety-system' || project.id === 'stock-forecaster' || project.id === 'vibe-navigator') && (
          <div className="mt-auto pt-4">
            <Link href={`/projects/${project.id}#projects`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-300 hover:shadow-lg"
                style={{ 
                  backgroundColor: '#9D50BB', 
                  color: '#EAE6FF',
                  border: '1px solid #9D50BB'
                }}
              >
                <FileText className="w-4 h-4" />
                Read Case Study
              </motion.button>
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'AI/ML', 'Full-Stack', 'Data Science'];
  
  const getProjectCategory = (title: string) => {
    if (title.includes('AI') || title.includes('Safety') || title.includes('Gesture') || title.includes('Language')) return 'AI/ML';
    if (title.includes('Customer') || title.includes('Churn') || title.includes('News')) return 'Data Science';
    if (title.includes('Weather') || title.includes('Chat') || title.includes('Portfolio')) return 'Full-Stack';
    return 'AI/ML';
  };

  const filteredProjects = projects.filter(project => 
    activeFilter === 'All' || getProjectCategory(project.title) === activeFilter
  );

  return (
    <section id="projects" className="px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ color: '#EAE6FF' }}>
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg mb-8 px-4" style={{ color: '#EAE6FF' }}>
            A showcase of my AI/ML and full-stack development work
          </p>
          
          {/* Major Projects Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ backgroundColor: 'rgba(157, 80, 187, 0.2)', border: '1px solid #9D50BB' }}
          >
            <span className="text-yellow-400">🏆</span>
            <span className="text-sm font-semibold" style={{ color: '#EAE6FF' }}>
              Major Projects Showcase
            </span>
          </motion.div>
          
          {/* Filter Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'shadow-lg scale-105' 
                    : 'hover:scale-105'
                }`}
                style={{
                  backgroundColor: activeFilter === filter ? '#9D50BB' : '#1A142D',
                  color: '#EAE6FF',
                  borderColor: '#9D50BB',
                  border: '1px solid'
                }}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          key={activeFilter} // Re-trigger animation when filter changes
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg" style={{ color: '#EAE6FF' }}>
              No projects found in the {activeFilter} category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
