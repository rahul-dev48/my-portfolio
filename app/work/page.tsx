"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Github, Brain, Database, LineChart, Bot, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All Projects", icon: Filter },
  { id: "ml", label: "Machine Learning", icon: Brain },
  { id: "data", label: "Data Science", icon: Database },
  { id: "analytics", label: "Analytics", icon: LineChart },
  { id: "genai", label: "Gen AI", icon: Bot },
]

const projects = [
  {
    id: 1,
    title: "Sentiment Analysis Engine",
    description: "A production-grade NLP pipeline that processes customer reviews and feedback in real-time. Built with transformer architecture achieving 94% accuracy across multiple domains. Features include aspect-based sentiment detection, emotion classification, and trend analysis dashboard.",
    category: "ml",
    tags: ["Python", "Transformers", "FastAPI", "Redis", "PostgreSQL"],
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Throughput", value: "1000 req/s" },
      { label: "Latency", value: "<100ms" },
    ],
    featured: true,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 2,
    title: "Sales Forecasting System",
    description: "Time-series forecasting solution for retail businesses to optimize inventory and staffing. Combines traditional statistical methods with deep learning for robust predictions across seasonal patterns and market trends.",
    category: "data",
    tags: ["Prophet", "LSTM", "Pandas", "Streamlit", "AWS"],
    metrics: [
      { label: "MAPE", value: "8.2%" },
      { label: "Forecast Horizon", value: "90 days" },
      { label: "Data Points", value: "1M+" },
    ],
    featured: true,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 3,
    title: "Customer Churn Predictor",
    description: "End-to-end ML pipeline identifying at-risk customers with explainable AI features. Integrates with CRM systems to provide actionable retention strategies and automated alert systems.",
    category: "analytics",
    tags: ["Scikit-learn", "XGBoost", "SHAP", "MLflow", "Docker"],
    metrics: [
      { label: "AUC-ROC", value: "0.91" },
      { label: "Precision", value: "87%" },
      { label: "Retention Lift", value: "+23%" },
    ],
    featured: false,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 4,
    title: "Image Classification API",
    description: "CNN-based microservice for automated product categorization in e-commerce. Features transfer learning from ResNet50 with custom classification heads for domain-specific categories.",
    category: "ml",
    tags: ["TensorFlow", "Keras", "Docker", "GCP", "Flask"],
    metrics: [
      { label: "Top-5 Accuracy", value: "98%" },
      { label: "Categories", value: "500+" },
      { label: "Inference", value: "50ms" },
    ],
    featured: false,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 5,
    title: "RAG-Powered Knowledge Assistant",
    description: "Conversational AI system using Retrieval-Augmented Generation for enterprise knowledge management. Enables semantic search across documentation with context-aware responses.",
    category: "genai",
    tags: ["LangChain", "OpenAI", "Pinecone", "Next.js", "TypeScript"],
    metrics: [
      { label: "Relevance Score", value: "92%" },
      { label: "Documents Indexed", value: "50K+" },
      { label: "Avg Response", value: "2.1s" },
    ],
    featured: true,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 6,
    title: "Real-time Anomaly Detection",
    description: "Streaming analytics platform for detecting anomalies in IoT sensor data. Uses isolation forests and autoencoders for unsupervised detection with minimal false positives.",
    category: "analytics",
    tags: ["Apache Kafka", "PyTorch", "InfluxDB", "Grafana", "Python"],
    metrics: [
      { label: "Detection Rate", value: "99.2%" },
      { label: "False Positives", value: "<2%" },
      { label: "Latency", value: "200ms" },
    ],
    featured: false,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 7,
    title: "Text Summarization Tool",
    description: "Abstractive text summarization using fine-tuned T5 models. Supports multiple document types including research papers, news articles, and legal documents.",
    category: "genai",
    tags: ["Hugging Face", "T5", "FastAPI", "React", "MongoDB"],
    metrics: [
      { label: "ROUGE-L", value: "0.42" },
      { label: "Compression", value: "85%" },
      { label: "Languages", value: "5" },
    ],
    featured: false,
    links: {
      demo: "#",
      github: "#",
    }
  },
  {
    id: 8,
    title: "Recommendation Engine",
    description: "Hybrid recommendation system combining collaborative filtering with content-based approaches. Powers personalized product suggestions with real-time user behavior tracking.",
    category: "data",
    tags: ["Surprise", "Neo4j", "Redis", "Python", "Docker"],
    metrics: [
      { label: "Click-through", value: "+45%" },
      { label: "Coverage", value: "92%" },
      { label: "Diversity", value: "0.78" },
    ],
    featured: false,
    links: {
      demo: "#",
      github: "#",
    }
  },
]

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  
  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)
  
  const featuredProjects = filteredProjects.filter(p => p.featured)
  const otherProjects = filteredProjects.filter(p => !p.featured)

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <span className="font-mono text-sm text-primary">{`// My work`}</span>
          <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-space)] font-bold mt-4 mb-6">
            Projects & <span className="gradient-text">Experiments</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A curated collection of my AI and data science projects. Each represents a unique challenge 
            solved through data-driven approaches and innovative machine learning techniques.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground glow-sm"
                  : "glass-card interactive-card text-muted-foreground hover:text-foreground"
              )}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-mono text-muted-foreground mb-6"
            >
              {`// Featured`}
            </motion.h2>
            
            <div className="space-y-6">
              {featuredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <div className="glass-card interactive-card rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    
                    <div className="relative z-10 grid md:grid-cols-3 gap-8">
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-primary px-2 py-1 rounded-md bg-primary/10">
                            {categories.find(c => c.id === project.category)?.label}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">Featured Project</span>
                        </div>
                        
                        <h3 className="text-2xl font-[family-name:var(--font-space)] font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        
                        <p className="text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-mono px-2 py-1 rounded-md bg-secondary text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex gap-3 pt-4">
                          <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                              View Demo
                              <ArrowUpRight className="ml-1 h-3 w-3" />
                            </a>
                          </Button>
                          <Button asChild variant="outline" size="sm" className="bg-transparent border-border hover:bg-card">
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-1 h-3 w-3" />
                              Source
                            </a>
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <span className="text-xs font-mono text-muted-foreground">Metrics</span>
                        <div className="space-y-3">
                          {project.metrics.map((metric) => (
                            <div key={metric.label} className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">{metric.label}</span>
                              <span className="text-lg font-[family-name:var(--font-space)] font-bold text-primary">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        {otherProjects.length > 0 && (
          <div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-mono text-muted-foreground mb-6"
            >
              {`// More projects`}
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-card interactive-card rounded-2xl p-4 sm:p-6 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-primary px-2 py-1 rounded-md bg-primary/10">
                        {categories.find(c => c.id === project.category)?.label}
                      </span>
                      <div className="flex gap-2">
                        <a 
                          href={project.links.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-card text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                        <a 
                          href={project.links.demo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-card text-muted-foreground hover:text-primary transition-colors"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-[family-name:var(--font-space)] font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-1 rounded-md bg-secondary text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-sm font-[family-name:var(--font-space)] font-bold text-primary">
                            {metric.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-muted-foreground">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
