import { Skill, Project, Experience, Profile } from './types';

export const profile: Profile = {
  name: "Manish Kumar",
  title: "Machine Learning Engineer | AI Engineer | Full-Stack Developer",
  bio: "Enthusiastic and self-driven tech professional with hands-on experience in AI/ML, full-stack development, and data analytics. Passionate about solving real-world problems using technology, with a track record of delivering end-to-end projects including AI systems, web apps, and trading simulations. Winner of IIT Delhi AI Hackathon.",
  email: "manishkumar.boss50403@gmail.com",
  phone: "+91 6205143493",
  github: "https://github.com/Manish0729",
  linkedin: "https://www.linkedin.com/in/manish-k-7087b529a",
  hackerrank: "https://www.hackerrank.com/profile/manishkumar_bos1",
  leetcode: "https://leetcode.com/u/Manish_00073/",
  location: "Delhi, India"
};

export const skills: Skill[] = [
  { name: "Python", position: [-4, 0, 0], icon: "🐍" },
  { name: "TensorFlow", position: [-2, 3, 0], icon: "🧠" },
  { name: "React", position: [4, 0, 0], icon: "⚛️" },
  { name: "Node.js", position: [6, 3, 0], icon: "🟢" },
  { name: "MongoDB", position: [-6, 3, 0], icon: "🍃" },
  { name: "OpenCV", position: [-2, -3, 0], icon: "👁️" },
  { name: "JavaScript", position: [2, -3, 0], icon: "🟨" },
  { name: "Git", position: [0, -4, 0], icon: "📦" },
  { name: "FastAPI", position: [2, 3, 0], icon: "⚡" },
  { name: "YOLOv5", position: [-4, 3, 0], icon: "🎯" },
  { name: "TypeScript", position: [4, -3, 0], icon: "🔷" },
  { name: "Docker", position: [0, 4, 0], icon: "🐳" },
];

export const projects: Project[] = [
  {
    id: "ai-safety-system",
    title: "AI-Powered Public Safety System",
    description: "1st Place Winner, IIT Delhi Hackathon. Real-time system using YOLOv5 & IoT to detect violent activities and send alerts to authorities and emergency contacts.",
    tech: ["Python", "TensorFlow", "OpenCV", "YOLOv5"],
    github: "https://github.com/Manish0729/AI-Market-Trend-Forecaster",
    liveDemo: "https://ai-safety-demo.vercel.app",
    image: "/assets/projects/ai-safety-system.png",
    isMajor: true,
    award: "🏆 1st Place Winner",
    githubStats: { stars: 47, forks: 12 }
  },
  {
    id: "vibe-navigator",
    title: "Vibe Navigator - GenAI City Explorer",
    description: "End-to-end web app using React, FastAPI, and a RAG model with GPT-4 to find city spots based on user-described 'vibes'. Features intelligent recommendation engine and real-time processing.",
    tech: ["React", "Node.js", "Python", "MongoDB", "FastAPI"],
    github: "https://github.com/Manish0729/vibe-navigator-or-ai-city-explorer",
    liveDemo: "https://vibe-navigator.vercel.app",
    image: "/assets/projects/vibe-navigator.png",
    isMajor: true,
    award: "🚀 Full-Stack AI",
    githubStats: { stars: 52, forks: 8 }
  },
  {
    id: "credit-card-fraud",
    title: "Credit Card Fraud Detection System",
    description: "End-to-end ML pipeline detecting fraudulent credit card transactions with high accuracy using advanced machine learning algorithms. Built using Logistic Regression, Random Forest, and XGBoost.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "XGBoost", "NumPy", "Seaborn"],
    github: "https://github.com/Manish0729/credit-card-fraud-detection",
    image: "/assets/projects/credit-card-fraud-detection.png?v=2",
    isMajor: true,
    award: "💎 End-to-End ML",
    githubStats: { stars: 38, forks: 15 }
  },
  {
    id: "customer-churn",
    title: "Customer Churn Prediction Model",
    description: "Predictive analytics model using gradient boosting to identify customers likely to churn, helping businesses retain customers proactively with advanced machine learning algorithms and real-time processing.",
    tech: ["Python", "TensorFlow", "Pandas"],
    github: "https://github.com/Manish0729/customer-churn-prediction-cli",
    image: "/assets/projects/customer-churn.png",
    isMajor: true,
    award: "📊 Business Analytics",
    githubStats: { stars: 55, forks: 17 }
  },
  {
    id: "language-translator",
    title: "Real-time Language Translation Tool",
    description: "Multi-language translation application with speech-to-text and text-to-speech capabilities using advanced NLP models and real-time processing with high accuracy and machine learning.",
    tech: ["Python", "TensorFlow", "JavaScript"],
    github: "https://github.com/Manish0729/language-translation-tool",
    liveDemo: "https://lang-translator.vercel.app",
    image: "/assets/projects/language-translator.png",
    githubStats: { stars: 40, forks: 7 }
  },
  {
    id: "spam-detection",
    title: "SMS Spam Detection System",
    description: "Natural language processing model to classify SMS messages as spam or legitimate with high precision and recall using advanced text analysis and machine learning algorithms.",
    tech: ["Python", "TensorFlow", "NLTK"],
    github: "https://github.com/Manish0729/spam-sms-detection-cli",
    image: "/assets/projects/spam-detection.png",
    githubStats: { stars: 21, forks: 11 }
  },
  {
    id: "stock-forecaster",
    title: "Sentiment-Augmented Stock Trend Forecaster",
    description: "AI-powered forecasting app that analyzes news sentiment using Hugging Face and technical indicators to predict stock price trends using Prophet model with real-time market data integration.",
    tech: ["Python", "Hugging Face", "Prophet", "Pandas", "Streamlit"],
    github: "https://github.com/Manish0729/AI-Market-Trend-Forecaster",
    liveDemo: "https://ai-market-trend-forecaster-ak6vbewbtukiqjnmj7jbgj.streamlit.app",
    image: "/assets/projects/stock-forecaster.png",
    isMajor: true,
    award: "⭐ Advanced AI Project",
    githubStats: { stars: 0, forks: 0 },
    projectReport: "/assets/projects/stock-forecaster-report.pdf",
    presentation: "https://www.canva.com/design/DAF9BEmhniU/4hAO7MFwKusN0fUQOrqjZw/view?utm_content=DAF9BEmhniU&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc4398aa980"
  },
  {
    id: "skin-disease-detection",
    title: "Skin Disease Detection using Deep Learning",
    description: "CNN model trained on dermatology image datasets with TensorFlow, achieving 92% validation accuracy for automated skin disease classification and early diagnosis assistance.",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV", "Matplotlib"],
    github: "https://github.com/Manish0729/hand-gesture-control",
    image: "/assets/projects/skin-disease-detection.png",
    isMajor: true,
    award: "🎯 92% Accuracy",
    githubStats: { stars: 78, forks: 14 }
  },
  {
    id: "chatbot-nlp",
    title: "Context-Aware Chatbot with NLP",
    description: "Intelligent chatbot using Python and NLTK for handling user queries with context awareness, integrated with a modern front-end UI for seamless user interaction.",
    tech: ["Python", "NLTK", "Flask", "JavaScript", "HTML/CSS"],
    github: "https://github.com/Manish0729/faq-chatbot2",
    image: "/assets/projects/chatbot-nlp.png",
    githubStats: { stars: 29, forks: 6 }
  },
];

export const experiences: Experience[] = [
  {
    id: "hackathon-winner",
    date: "Mar 2025",
    title: "1st Place Winner - AI Hackathon",
    company: "IIT Delhi",
    description: "Developed a fully functional AI + IoT solution for women's safety using computer vision and real-time alert systems. Achieved 99.2% accuracy in violence detection using YOLOv5 and real-time processing."
  },
  {
    id: "ai-developer",
    date: "Aug 2023 - Present",
    title: "AI Developer (Project-based)",
    company: "Independent Projects",
    description: "Built a forex trading strategy simulator using Python with support/resistance logic and backtested using Pandas. Improved accuracy and profit ratio through iterative testing. Participated in 48-hour AI hackathon for safety-monitoring system using computer vision."
  },
  {
    id: "ai-ml-minor",
    date: "2024 - Present",
    title: "Minor in AI/ML",
    company: "IIT Ropar, Punjab",
    description: "Pursuing specialized coursework in Artificial Intelligence and Machine Learning, focusing on advanced algorithms, deep learning, and real-world applications."
  },
  {
    id: "bachelor-bca",
    date: "2023 - Present",
    title: "Bachelor of Computer Applications",
    company: "GNIOT Institute Of Technology, Greater Noida",
    description: "Comprehensive study in computer applications, software development, database management, and system design with hands-on project experience."
  },
];
