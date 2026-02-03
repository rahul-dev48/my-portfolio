"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { useRef } from "react"
import { ArrowRight, Brain, Database, LineChart, Sparkles, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const domains = [
  { icon: Brain, label: "Machine Learning", delay: 0 },
  { icon: Database, label: "Data Engineering", delay: 0.1 },
  { icon: LineChart, label: "Analytics", delay: 0.2 },
  { icon: Sparkles, label: "Gen AI", delay: 0.3 },
]

const floatingElements = [
  { text: "TensorFlow", x: "10%", y: "20%", delay: 0 },
  { text: "PyTorch", x: "85%", y: "15%", delay: 0.5 },
  { text: "Python", x: "75%", y: "70%", delay: 1 },
  { text: "Pandas", x: "15%", y: "75%", delay: 1.5 },
  { text: "Scikit-learn", x: "90%", y: "45%", delay: 2 },
  { text: "NumPy", x: "5%", y: "50%", delay: 2.5 },
]

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div ref={containerRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated floating tech labels */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingElements.map((el, i) => (
            <motion.div
              key={i}
              className="absolute font-mono text-xs text-primary/30 hidden lg:block"
              style={{ left: el.x, top: el.y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.2, 0.5, 0.2],
                scale: 1,
                y: [0, -20, 0]
              }}
              transition={{
                opacity: { duration: 4, repeat: Number.POSITIVE_INFINITY, delay: el.delay },
                scale: { duration: 0.5, delay: el.delay },
                y: { duration: 6, repeat: Number.POSITIVE_INFINITY, delay: el.delay }
              }}
            >
              {el.text}
            </motion.div>
          ))}
        </div>

        {/* Neural network lines decoration */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {[...Array(8)].map((_, i) => (
            <motion.line
              key={i}
              x1={`${10 + i * 12}%`}
              y1="0%"
              x2={`${30 + i * 8}%`}
              y2="100%"
              stroke="url(#line-gradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, delay: i * 0.2 }}
            />
          ))}
        </svg>

        <motion.div 
          style={{ y, opacity }}
          className="relative z-10 container mx-auto px-6 pt-24"
        >
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-muted-foreground">Open to opportunities</span>
            </motion.div>

            {/* Main headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-[family-name:var(--font-space)] font-bold tracking-tight">
                <span className="text-foreground">Rahul</span>
                <span className="gradient-text"> Kumar</span>
              </h1>
              
              <motion.div 
                className="flex items-center justify-center gap-3 text-xl sm:text-2xl lg:text-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-muted-foreground font-light">I build</span>
                <span className="font-[family-name:var(--font-space)] font-semibold text-primary">
                  intelligent systems
                </span>
              </motion.div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty"
            >
              AI Engineer transforming complex data into actionable intelligence. 
              Specializing in machine learning, data science, and building systems that learn and adapt.
            </motion.p>

            {/* Domain pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {domains.map((domain, i) => (
                <motion.div
                  key={domain.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + domain.delay }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl glass-card interactive-card cursor-default"
                >
                  <domain.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                  <span className="text-xs sm:text-sm font-medium text-foreground">{domain.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-sm group">
                <Link href="/work">
                  Explore My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-border hover:bg-card hover:border-primary/50">
                <Link href="/contact">
                  Get in Touch
                </Link>
              </Button>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="pt-16"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="flex flex-col items-center gap-2 text-muted-foreground"
              >
                <span className="text-xs font-mono uppercase tracking-wider">Scroll to explore</span>
                <ChevronDown className="h-5 w-5" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Highlight Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-card interactive-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
              
              <div className="relative z-10 space-y-8">
                <div className="space-y-4">
                  <motion.span 
                    className="font-mono text-sm text-primary"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    {`// About me`}
                  </motion.span>
                  
                  <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-space)] font-bold text-foreground">
                    Engineering Intelligence,<br />
                    <span className="gradient-text">One Model at a Time</span>
                  </h2>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  As a fresh AI Engineer, I bring a unique blend of academic rigor and hands-on project experience. 
                  My passion lies in developing machine learning solutions that solve real-world problems - from 
                  predictive analytics to natural language processing. I thrive on turning messy data into 
                  meaningful insights and building systems that continuously learn and improve.
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4">
                  {[
                    { value: "10+", label: "Projects Built" },
                    { value: "5+", label: "ML Models Deployed" },
                    { value: "3+", label: "Certifications" },
                    { value: "100%", label: "Passion" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-2xl md:text-3xl font-[family-name:var(--font-space)] font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono mt-1">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="pt-4"
                >
                  <Button asChild variant="outline" className="bg-transparent border-border hover:bg-card hover:border-primary/50 group">
                    <Link href="/about">
                      Learn More About Me
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-mono text-sm text-primary">{`// Featured work`}</span>
            <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-space)] font-bold mt-4">
              Projects That <span className="gradient-text">Define Me</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: "Sentiment Analysis Engine",
                description: "NLP model analyzing customer feedback with 94% accuracy using transformer architecture.",
                tags: ["Python", "Transformers", "FastAPI"],
                type: "Machine Learning"
              },
              {
                title: "Sales Forecasting System",
                description: "Time-series prediction model helping businesses optimize inventory management.",
                tags: ["Prophet", "Pandas", "Streamlit"],
                type: "Data Science"
              },
              {
                title: "Image Classification API",
                description: "CNN-based service for automated product categorization in e-commerce.",
                tags: ["TensorFlow", "Docker", "GCP"],
                type: "Deep Learning"
              },
              {
                title: "Customer Churn Predictor",
                description: "ML pipeline identifying at-risk customers with actionable retention insights.",
                tags: ["Scikit-learn", "MLflow", "PostgreSQL"],
                type: "Analytics"
              },
            ].map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href="/work">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card interactive-card rounded-2xl p-4 sm:p-6 h-full group cursor-pointer"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-primary px-2 py-1 rounded-md bg-primary/10">
                          {project.type}
                        </span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                      
                      <h3 className="text-xl font-[family-name:var(--font-space)] font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-2 py-1 rounded-md bg-secondary text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
              <Link href="/work">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 pb-40">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-3xl" />
              
              <div className="glass-card rounded-3xl p-8 md:p-16 relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-space)] font-bold">
                    {"Let's Build Something"}
                    <br />
                    <span className="gradient-text">Intelligent Together</span>
                  </h2>
                  
                  <p className="text-muted-foreground max-w-lg mx-auto">
                    Looking for an AI Engineer who brings fresh perspectives and cutting-edge skills? 
                    {"I'm eager to contribute to innovative projects and grow with forward-thinking teams."}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-sm group">
                      <Link href="/contact">
                        Start a Conversation
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
