'use client';

import Link from 'next/link';
import Navigation from '@/components/common/Navigation';
import { motion } from 'framer-motion';
import { 
  FileText, 
  BookOpen, 
  Zap, 
  CheckCircle2, 
  FileEdit, 
  Brain,
  ArrowRight
} from 'lucide-react';
import { AnimatedCard, AnimatedContainer } from '@/components/common/AnimatedComponents';

const tools = [
  {
    href: '/dashboard',
    icon: FileText,
    title: 'Plagiarism Checker',
    description: 'Scan your text against billions of web pages and academic papers to ensure originality.',
    gradient: 'from-primary-indigo-500 to-primary-purple-500',
  },
  {
    href: '/citation',
    icon: BookOpen,
    title: 'Citation Generator',
    description: 'Generate perfect citations in 10+ styles including APA, MLA, Chicago, Harvard, and more.',
    gradient: 'from-primary-purple-500 to-primary-cyan-500',
  },
  {
    href: '/enhance',
    icon: Zap,
    title: 'AI Text Enhancer',
    description: 'Rewrite, summarize, expand, or change the tone of your text using advanced AI.',
    gradient: 'from-primary-cyan-500 to-primary-indigo-500',
  },
  {
    href: '/grammar',
    icon: CheckCircle2,
    title: 'Grammar Checker',
    description: 'Catch grammar, spelling, and punctuation errors with detailed suggestions.',
    gradient: 'from-success-500 to-primary-cyan-500',
  },
  {
    href: '/essay',
    icon: FileEdit,
    title: 'Essay Checker',
    description: 'Get comprehensive feedback on readability, structure, and overall essay quality.',
    gradient: 'from-primary-purple-500 to-primary-indigo-500',
  },
  {
    href: '/ai-detector',
    icon: Brain,
    title: 'AI Detector',
    description: 'Detect whether text was written by AI or human with advanced analysis.',
    gradient: 'from-primary-indigo-500 to-primary-cyan-500',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-subtle dark:bg-gradient-to-br dark:from-neutral-50 dark:to-neutral-100">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1
              className="text-5xl md:text-6xl font-extrabold font-display text-neutral-900 mb-6 tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Your Complete Writing
              <span className="block gradient-text">Assistant Platform</span>
            </motion.h1>
            <motion.p
              className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Check for plagiarism, generate citations, enhance your text with AI, and more. All the tools you need for perfect writing.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary text-white font-semibold text-lg rounded-xl shadow-card-hover hover:scale-105 transition-transform duration-normal"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Feature Cards */}
          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.href} href={tool.href}>
                  <AnimatedCard delay={index * 0.08} className="p-8 group cursor-pointer">
                    <motion.div
                      className={`w-12 h-12 bg-gradient-to-r ${tool.gradient} rounded-lg flex items-center justify-center mb-4`}
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold font-display text-neutral-900 mb-2">
                      {tool.title}
                    </h3>
                    <p className="text-base text-neutral-600 mb-4 leading-relaxed">
                      {tool.description}
                    </p>
                    <motion.div
                      className="gradient-text font-medium inline-flex items-center gap-2"
                      initial={{ x: 0 }}
                      whileHover={{ x: 8 }}
                      transition={{ duration: 0.2 }}
                    >
                      Try it now
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </AnimatedCard>
                </Link>
              );
            })}
          </AnimatedContainer>

          {/* CTA Banner */}
          <motion.div
            className="relative overflow-hidden bg-gradient-primary rounded-2xl shadow-modal p-12 text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 bg-gradient-card opacity-20"></div>
            <div className="relative">
              <h2 className="text-3xl font-bold font-display mb-4">
                Ready to improve your writing?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join thousands of students, writers, and professionals using Plagly.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-indigo-600 font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Start Writing Better Today
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-300 bg-neutral-50 dark:bg-neutral-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-neutral-600">
            <p className="font-medium">© 2025 Plagly Clone. All rights reserved.</p>
            <p className="mt-2 text-sm">This is a demo application showcasing writing tools and features.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
