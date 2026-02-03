"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, MapPin, GraduationCap, Heart, Coffee, BookOpen, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

const quickFacts = [
  { icon: MapPin, label: "Location", value: "India" },
  { icon: GraduationCap, label: "Education", value: "B.Tech in CS/AI" },
  { icon: Heart, label: "Passion", value: "AI & Data" },
  { icon: Coffee, label: "Fuel", value: "Coffee & Curiosity" },
]

const interests = [
  "Machine Learning Research",
  "Open Source Contribution",
  "Technical Writing",
  "Problem Solving",
  "Chess",
  "Reading Sci-Fi",
]

const values = [
  {
    icon: Target,
    title: "Purpose-Driven",
    description: "Building AI solutions that create real impact and solve meaningful problems."
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Staying curious and committed to mastering emerging technologies and techniques."
  },
  {
    icon: Heart,
    title: "Collaboration",
    description: "Believing that the best solutions emerge from diverse perspectives working together."
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <span className="font-mono text-sm text-primary">{`// About me`}</span>
          <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-space)] font-bold mt-4 mb-6">
            The Mind Behind <span className="gradient-text">the Models</span>
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card interactive-card rounded-2xl p-4 sm:p-6 md:p-8"
            >
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {`Hey there! I'm Rahul Kumar, an aspiring AI Engineer with a deep fascination for 
                  how machines can learn, reason, and create. My journey into AI began with a simple 
                  question: "Can we teach computers to think?" That curiosity has evolved into a 
                  passionate pursuit of building intelligent systems.`}
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {`As a fresh graduate, I bring an unbridled enthusiasm for learning and a modern 
                  perspective on AI development. My academic foundation in Computer Science, combined 
                  with hands-on project experience, has equipped me with both theoretical knowledge 
                  and practical skills in machine learning, data science, and deep learning.`}
                </p>
                
                <p className="text-muted-foreground leading-relaxed">
                  {`What excites me most is the potential of AI to solve real-world problems - from 
                  helping businesses make data-driven decisions to developing systems that can understand 
                  and generate human language. I'm not just looking for a job; I'm looking for 
                  opportunities to contribute to meaningful AI projects and grow alongside innovative teams.`}
                </p>
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-mono text-sm text-primary">{`// What drives me`}</span>
              <h2 className="text-2xl font-[family-name:var(--font-space)] font-bold mt-4 mb-6">
                Core Values
              </h2>
              
              <div className="grid sm:grid-cols-3 gap-4">
                {values.map((value, i) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card interactive-card rounded-xl p-4 sm:p-5 group"
                  >
                    <div className="p-2 rounded-lg bg-primary/10 w-fit mb-3">
                      <value.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-[family-name:var(--font-space)] font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <span className="font-mono text-sm text-primary">{`// My approach`}</span>
                <h2 className="text-2xl font-[family-name:var(--font-space)] font-bold mt-4 mb-6">
                  How I Think About AI
                </h2>
                
                <div className="space-y-4 text-muted-foreground">
                  <p className="leading-relaxed">
                    {`I believe AI should be built with intention. Every model I develop starts with 
                    understanding the problem deeply before writing a single line of code. Data quality 
                    matters more than model complexity, and the best solutions are often the simplest 
                    ones that work reliably.`}
                  </p>
                  <p className="leading-relaxed">
                    {`I'm equally passionate about explainability and ethics in AI. Building trust in 
                    AI systems requires transparency about how they work and acknowledgment of their 
                    limitations. I strive to create solutions that not only perform well but can be 
                    understood and trusted by the people who use them.`}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-[family-name:var(--font-space)] font-semibold text-foreground mb-4">
                Quick Facts
              </h3>
              <div className="space-y-4">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <fact.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{fact.label}</p>
                      <p className="text-sm font-medium text-foreground">{fact.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-[family-name:var(--font-space)] font-semibold text-foreground mb-4">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <p className="text-sm text-muted-foreground mb-4">
                {`Interested in working together or just want to chat about AI?`}
              </p>
              <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group">
                <Link href="/contact">
                  {`Let's Connect`}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>

            {/* Fun Fact */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card rounded-2xl p-6 border-primary/20"
            >
              <span className="font-mono text-xs text-primary">{`// Fun fact`}</span>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {`I once trained a neural network to predict my coffee consumption patterns. 
                Turns out, it's highly correlated with debugging sessions. The model achieved 
                89% accuracy - my coffee maker should probably be scared.`}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
