'use client';

import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Code, Github, ExternalLink, Award, Target, Lightbulb, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { projects } from '@/data';

interface ProjectCaseStudyProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default function ProjectCaseStudy({ params }: ProjectCaseStudyProps) {
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  const resolvedParams = use(params);

  useEffect(() => {
    const foundProject = projects.find(p => p.id === resolvedParams.projectId);
    setProject(foundProject);
    setLoading(false);
  }, [resolvedParams.projectId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <button 
            onClick={() => router.back()}
            className="text-purple-400 hover:text-purple-300 cursor-pointer"
          >
            ← Back to Portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20"
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <button 
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </button>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            {project.award && (
              <span className="px-3 py-1 rounded-full text-sm font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                {project.award}
              </span>
            )}
            {project.isMajor && (
              <span className="px-3 py-1 rounded-full text-sm font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                Major Project
              </span>
            )}
          </div>
          
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{
              background: 'linear-gradient(to right, #A855F7, #E9D5FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {project.title}
          </h1>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
            {project.id === 'stock-forecaster'
              ? "An AI-powered system designed to deliver more accurate and reliable market predictions by integrating quantitative data with news sentiment analysis."
              : project.id === 'vibe-navigator'
              ? "Building an end-to-end AI application that finds city spots based on user-described \"vibes\" instead of simple keywords."
              : project.description
            }
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 rounded-2xl overflow-hidden shadow-2xl"
        >
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={600}
            className="w-full h-auto"
            priority
          />
        </motion.div>

        {/* Core Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gray-900/50 rounded-xl p-6 border border-purple-500/20">
            <User className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="font-semibold text-lg mb-2">My Role</h3>
            <p className="text-gray-300">
              {project.id === 'stock-forecaster'
                ? "As the sole developer of this project, I was responsible for the complete end-to-end solution, including data ingestion, NLP pipeline construction, model training and selection, Explainable AI (XAI) integration, and the development of the final interactive web application."
                : project.id === 'vibe-navigator'
                ? "As the sole developer, I designed and built the entire full-stack application, from the React frontend to the FastAPI backend and the integration of the Generative AI (RAG) pipeline."
                : "Full-Stack Developer & AI Engineer"
              }
            </p>
          </div>
          
          <div className="bg-gray-900/50 rounded-xl p-6 border border-purple-500/20">
            <Calendar className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Timeline</h3>
            <p className="text-gray-300">3 months development</p>
          </div>
          
          <div className="bg-gray-900/50 rounded-xl p-6 border border-purple-500/20">
            <Code className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Tech Stack</h3>
            {project.id === 'stock-forecaster' ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Facebook Prophet</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Hugging Face Transformers</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">SHAP</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Streamlit</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Plotly</span>
                </div>
              </div>
            ) : project.id === 'vibe-navigator' ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">React</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">FastAPI</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Langchain</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">GPT-4</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">Python</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">MongoDB</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.slice(0, 4).map((tech: string) => (
                  <span key={tech} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* The Problem */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-red-400" />
            <h2 className="text-3xl font-bold">The Problem</h2>
          </div>
          <div className="bg-gray-900/30 rounded-xl p-8 border border-red-500/20">
            <p className="text-lg leading-relaxed text-gray-300">
              {project.id === 'stock-forecaster'
                ? "Traditional financial forecasting models are flawed. They often fail because they rely only on historical price data, ignoring the powerful impact of human emotion and news events on market behavior. These \"price-only\" models lack adaptability for different market conditions and operate as untrustworthy \"black boxes,\" providing predictions without any clear rationale."
                : project.id === 'vibe-navigator'
                ? "Traditional search engines for places are rigid. They rely on keywords like 'cafe' or 'park' and can't answer subjective, human questions like, \"Where's a quiet, cozy place to read a book?\" The challenge was to build a search tool that understands human intent and feeling."
                : project.id === 'ai-safety-system'
                ? "Public safety incidents, especially violence against women, often go unreported or undetected until it's too late. Traditional surveillance systems lack intelligent analysis capabilities and real-time alert mechanisms, creating significant gaps in emergency response systems."
                : "Traditional approaches to [problem area] lack efficiency and accuracy, leading to poor user experiences and suboptimal outcomes. The existing solutions are either too complex or insufficiently intelligent to handle real-world scenarios effectively."
              }
            </p>
          </div>
        </motion.section>

        {/* Challenges & Solutions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="w-6 h-6 text-yellow-400" />
            <h2 className="text-3xl font-bold">Challenges & Solutions</h2>
          </div>
          
          <div className="space-y-8">
            <div className="bg-gray-900/30 rounded-xl p-8 border border-yellow-500/20">
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">
                {project.id === 'stock-forecaster' 
                  ? "Challenge 1: Lack of Adaptability"
                  : project.id === 'vibe-navigator'
                  ? "Challenge 1: Grounding AI in Reality"
                  : "Challenge 1: Real-time Processing"
                }
              </h3>
              <p className="text-gray-300 mb-4">
                {project.id === 'stock-forecaster'
                  ? "Financial markets are not static; a model that works for a stable stock may fail for a volatile cryptocurrency. A one-size-fits-all approach is ineffective."
                  : project.id === 'vibe-navigator'
                  ? "Generative models can \"hallucinate\" or invent information. The main challenge was ensuring the AI's recommendations were based on real, verifiable user reviews and not just creative fiction."
                  : project.id === 'ai-safety-system' 
                  ? "Achieving real-time violence detection with high accuracy while maintaining low latency for emergency response."
                  : "Implementing efficient real-time processing while maintaining high performance standards."
                }
              </p>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Solution:</h4>
                <p className="text-gray-300">
                  {project.id === 'stock-forecaster'
                    ? "I engineered an innovative feature called the \"Automatic Model Showdown.\" The system automatically iterates through multiple Prophet model configurations and uses cross-validation to dynamically select the best-performing model with the lowest error for any given asset."
                    : project.id === 'vibe-navigator'
                    ? "I implemented a RAG pipeline using Langchain. The system first retrieves relevant user reviews from a database based on the user's query and then feeds this specific context to a GPT-4 model. This forces the AI to base its \"vibe\" analysis on actual data, making the recommendations trustworthy and accurate."
                    : project.id === 'ai-safety-system' 
                    ? "Optimized YOLOv5 model with custom training on violence detection datasets, implemented efficient video stream processing, and created a multi-threaded architecture for parallel processing of video frames."
                    : "Developed an optimized processing pipeline with efficient algorithms and parallel processing capabilities."
                  }
                </p>
              </div>
            </div>

            <div className="bg-gray-900/30 rounded-xl p-8 border border-yellow-500/20">
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">
                {project.id === 'stock-forecaster' 
                  ? "Challenge 2: The \"Black Box\" Dilemma"
                  : "Challenge 2: System Integration"
                }
              </h3>
              <p className="text-gray-300 mb-4">
                {project.id === 'stock-forecaster'
                  ? "Advanced AI models often provide forecasts without explaining their reasoning, which creates a massive barrier to trust for users."
                  : project.id === 'ai-safety-system' 
                  ? "Integrating multiple components including computer vision, IoT sensors, and emergency alert systems into a cohesive solution."
                  : project.id === 'vibe-navigator'
                  ? "Creating a seamless full-stack experience with real-time AI processing, responsive frontend, and scalable backend architecture."
                  : "Creating seamless integration between different system components and ensuring reliable data flow."
                }
              </p>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Solution:</h4>
                <p className="text-gray-300">
                  {project.id === 'stock-forecaster'
                    ? "I integrated the SHAP library to provide deep Explainable AI (XAI) insights. The final application generates a clear feature importance chart, showing users exactly which factors—like MACD, RSI, or news sentiment—were the biggest drivers behind the forecast. This transforms the \"black box\" into a transparent and trustworthy tool."
                    : project.id === 'ai-safety-system' 
                    ? "Built a modular microservices architecture using FastAPI, implemented WebSocket connections for real-time communication, and created a centralized alert management system with SMS and email notifications."
                    : project.id === 'vibe-navigator'
                    ? "Developed a React frontend with modern UI/UX, built a FastAPI backend with MongoDB for data persistence, implemented real-time API communication, and created a scalable deployment pipeline with Vercel and cloud services."
                    : "Designed a robust API architecture with proper error handling and implemented comprehensive testing strategies."
                  }
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* The Outcome */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h2 className="text-3xl font-bold">The Outcome</h2>
          </div>
          
          {project.id === 'stock-forecaster' ? (
            <div className="bg-gray-900/30 rounded-xl p-8 border border-green-500/20 mb-8">
              <p className="text-lg leading-relaxed text-gray-300 mb-6">
                The result is a polished and practical Streamlit web application that serves as a robust tool for comprehensive market analysis. It successfully integrates multiple data sources to provide nuanced predictions and delivers transparent, actionable insights through its user-friendly dashboard.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-400">Key Metric</h3>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <p className="text-gray-300">
                      <strong className="text-green-400">Performance Enhancement:</strong> The multi-factor model consistently outperformed simple trend-following approaches by capturing subtle market shifts correlated with sentiment.
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-400">Achievement</h3>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <p className="text-gray-300">
                      <strong className="text-green-400">Trust & Transparency:</strong> Successfully integrated Explainable AI to build user trust and provide confident, data-driven decision-making.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : project.id === 'vibe-navigator' ? (
            <div className="bg-gray-900/30 rounded-xl p-8 border border-green-500/20 mb-8">
              <p className="text-lg leading-relaxed text-gray-300 mb-6">
                The result is a fully deployed web application where users can have a natural conversation with an AI "local friend" to get personalized, vibe-based recommendations. The RAG implementation successfully reduced hallucinations and grounded the AI's responses in real-world data, creating a truly useful and innovative tool.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-900/30 rounded-xl p-8 border border-green-500/20">
                <h3 className="text-xl font-semibold mb-4 text-green-400">Key Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Accuracy:</span>
                    <span className="text-green-400 font-semibold">
                      {project.id === 'ai-safety-system' ? '99.2%' : project.id === 'vibe-navigator' ? '92%+' : '95%+'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Response Time:</span>
                    <span className="text-green-400 font-semibold">
                      {project.id === 'ai-safety-system' ? '< 2 seconds' : '< 1 second'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">GitHub Stars:</span>
                    <span className="text-green-400 font-semibold">{project.githubStats?.stars || 'N/A'}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900/30 rounded-xl p-8 border border-green-500/20">
                <h3 className="text-xl font-semibold mb-4 text-green-400">Achievements</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• {project.award || 'Successfully deployed and tested'}</li>
                  <li>• {project.id === 'ai-safety-system' ? 'Won 1st place at IIT Delhi Hackathon' : project.id === 'vibe-navigator' ? 'Featured in AI/ML communities and tech blogs' : 'Positive user feedback and adoption'}</li>
                  <li>• {project.id === 'ai-safety-system' ? 'Featured in tech publications' : project.id === 'vibe-navigator' ? 'Scalable architecture with modern tech stack' : 'Scalable architecture implemented'}</li>
                </ul>
              </div>
            </div>
          )}
        </motion.section>

        {/* Key Learnings */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-purple-400" />
            <h2 className="text-3xl font-bold">Key Learnings</h2>
          </div>
          
          <div className="bg-gray-900/30 rounded-xl p-8 border border-purple-500/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-purple-400">Technical Insights</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• {project.id === 'stock-forecaster' ? 'Integrating external regressors like a rolling sentiment score significantly enhances the predictive power of time-series models like Prophet.' : project.id === 'vibe-navigator' ? 'The power of Generative AI is truly unlocked when it is combined with reliable, structured data through techniques like RAG.' : project.id === 'ai-safety-system' ? 'Computer vision models require extensive optimization for real-time applications' : 'Performance optimization is crucial for user experience'}</li>
                  <li>• {project.id === 'stock-forecaster' ? 'Explainable AI (XAI) is not just a nice-to-have feature—it\'s essential for building trust in financial applications where users need to understand the reasoning behind predictions.' : project.id === 'vibe-navigator' ? 'RAG systems with GPT-4 enable powerful natural language understanding while maintaining accuracy and reducing hallucinations.' : project.id === 'ai-safety-system' ? 'IoT integration adds complexity but enables powerful real-world applications' : 'Modular architecture enables easier maintenance and scaling'}</li>
                  <li>• {project.id === 'stock-forecaster' ? 'Cross-validation and automated model selection are crucial for creating adaptable systems that work across different market conditions and asset types.' : project.id === 'vibe-navigator' ? 'Full-stack development requires careful API design and state management, especially when integrating complex AI pipelines.' : project.id === 'ai-safety-system' ? 'Emergency systems need redundant alert mechanisms for reliability' : 'User feedback drives iterative improvement'}</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3 text-purple-400">Project Management</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• {project.id === 'stock-forecaster' ? 'Building a modular pipeline—from data ingestion to the final UI—is critical for managing the complexity of end-to-end AI systems.' : project.id === 'vibe-navigator' ? 'This project provided deep, hands-on experience in building modern, end-to-end AI products.' : project.id === 'ai-safety-system' ? 'Hackathon constraints taught rapid prototyping skills' : 'Agile development methodology proved effective'}</li>
                  <li>• {project.id === 'stock-forecaster' ? 'For data-heavy applications, transparency is key. Providing Explainable AI insights is just as important as the prediction itself for building a tool that users will trust and adopt.' : project.id === 'vibe-navigator' ? 'The key learning was that the power of Generative AI is truly unlocked when it is combined with reliable, structured data through techniques like RAG.' : project.id === 'ai-safety-system' ? 'Team collaboration was essential for complex integrations' : 'Continuous testing prevents major issues'}</li>
                  <li>• {project.id === 'stock-forecaster' ? 'Iterative development with continuous validation against real market data is essential for building reliable financial forecasting tools.' : project.id === 'vibe-navigator' ? 'This project solidified my ability to architect and deploy complete, production-ready AI solutions.' : project.id === 'ai-safety-system' ? 'Documentation is crucial for emergency response systems' : 'Clear communication improves project outcomes'}</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Project Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-center"
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors justify-center"
          >
            <Github className="w-5 h-5" />
            View Source Code
          </a>
          
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors justify-center"
            >
              <ExternalLink className="w-5 h-5" />
              Live Demo
            </a>
          )}

          {project.projectReport && (
            <a
              href={project.projectReport}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors justify-center"
            >
              <ExternalLink className="w-5 h-5" />
              Project Report
            </a>
          )}

          {project.presentation && (
            <a
              href={project.presentation}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors justify-center"
            >
              <ExternalLink className="w-5 h-5" />
              Presentation
            </a>
          )}
        </motion.div>
      </div>
    </div>
  );
}
