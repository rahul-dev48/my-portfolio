"use client"

import { motion } from "framer-motion"
import { 
  Brain, Database, LineChart, Bot, Code, Server, 
  Cpu, Layers, GitBranch, Cloud, Workflow, Sparkles 
} from "lucide-react"

const skillCategories = [
  {
    title: "Machine Learning",
    icon: Brain,
    description: "Building predictive models and intelligent systems",
    skills: [
      { name: "TensorFlow", level: 90 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-learn", level: 95 },
      { name: "Keras", level: 88 },
      { name: "XGBoost", level: 90 },
    ],
    color: "from-orange-500 to-amber-500"
  },
  {
    title: "Data Science",
    icon: Database,
    description: "Extracting insights from complex datasets",
    skills: [
      { name: "Python", level: 95 },
      { name: "Pandas", level: 95 },
      { name: "NumPy", level: 92 },
      { name: "SQL", level: 88 },
      { name: "Jupyter", level: 90 },
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Analytics & Visualization",
    icon: LineChart,
    description: "Transforming data into actionable insights",
    skills: [
      { name: "Matplotlib", level: 88 },
      { name: "Seaborn", level: 85 },
      { name: "Plotly", level: 82 },
      { name: "Tableau", level: 75 },
      { name: "Power BI", level: 70 },
    ],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Generative AI",
    icon: Bot,
    description: "Building with LLMs and generative models",
    skills: [
      { name: "LangChain", level: 85 },
      { name: "OpenAI API", level: 88 },
      { name: "Hugging Face", level: 82 },
      { name: "RAG Systems", level: 80 },
      { name: "Prompt Engineering", level: 90 },
    ],
    color: "from-purple-500 to-pink-500"
  },
]

const tools = [
  { name: "Python", icon: Code },
  { name: "TensorFlow", icon: Brain },
  { name: "PyTorch", icon: Cpu },
  { name: "Docker", icon: Layers },
  { name: "Git", icon: GitBranch },
  { name: "AWS", icon: Cloud },
  { name: "MLflow", icon: Workflow },
  { name: "FastAPI", icon: Server },
]

const domains = [
  {
    title: "Natural Language Processing",
    description: "Text classification, sentiment analysis, named entity recognition, and text generation",
    applications: ["Chatbots", "Document Analysis", "Translation", "Summarization"]
  },
  {
    title: "Computer Vision",
    description: "Image classification, object detection, image segmentation, and visual recognition",
    applications: ["Product Recognition", "Quality Control", "Medical Imaging", "OCR"]
  },
  {
    title: "Predictive Analytics",
    description: "Time series forecasting, demand prediction, and trend analysis",
    applications: ["Sales Forecasting", "Risk Assessment", "Inventory Optimization", "Pricing"]
  },
  {
    title: "Recommendation Systems",
    description: "Collaborative filtering, content-based filtering, and hybrid approaches",
    applications: ["E-commerce", "Content Platforms", "Personalization", "Marketing"]
  },
]

export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-20"
        >
          <span className="font-mono text-sm text-primary">{`// Skills & Domains`}</span>
          <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-space)] font-bold mt-4 mb-6">
            Technical <span className="gradient-text">Arsenal</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A comprehensive toolkit built through hands-on projects and continuous learning. 
            From classical machine learning to cutting-edge generative AI.
          </p>
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="glass-card interactive-card rounded-2xl p-4 sm:p-6 md:p-8 group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-20`}>
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-[family-name:var(--font-space)] font-bold text-foreground">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.description}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, j) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.1, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="font-mono text-sm text-primary">{`// Tools & Technologies`}</span>
            <h2 className="text-3xl font-[family-name:var(--font-space)] font-bold mt-4">
              Daily <span className="gradient-text">Toolkit</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.05 }}
                className="glass-card interactive-card rounded-xl px-4 py-3 sm:px-6 sm:py-4 flex items-center gap-2 sm:gap-3 cursor-default"
              >
                <tool.icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-foreground">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Domains Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <span className="font-mono text-sm text-primary">{`// Application Domains`}</span>
            <h2 className="text-3xl font-[family-name:var(--font-space)] font-bold mt-4">
              Where I <span className="gradient-text">Apply AI</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {domains.map((domain, i) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card interactive-card rounded-2xl p-4 sm:p-6 group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-[family-name:var(--font-space)] font-bold text-foreground">
                    {domain.title}
                  </h3>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {domain.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {domain.applications.map((app) => (
                    <span
                      key={app}
                      className="text-xs font-mono px-2 py-1 rounded-md bg-primary/10 text-primary"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="glass-card interactive-card rounded-2xl p-6 sm:p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
            
            <div className="relative z-10">
              <span className="font-mono text-sm text-primary">{`// Continuous Learning`}</span>
              <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-space)] font-bold mt-4 mb-4">
                Always <span className="gradient-text">Evolving</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                Committed to staying at the forefront of AI technology through continuous learning, 
                certifications, and hands-on experimentation with emerging tools and techniques.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {["TensorFlow Developer", "AWS ML Specialty", "Deep Learning Specialization"].map((cert, i) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="px-4 py-2 rounded-lg bg-secondary text-sm text-foreground font-medium"
                  >
                    {cert}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
