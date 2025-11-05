'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { EssayCheckResult } from '@/lib/types';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton } from '@/components/common/Button';
import { CircularProgress } from '@/components/common/CircularProgress';
import { FileText, Lightbulb, CheckCircle2, BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EssayPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<EssayCheckResult | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/session');
      if (response.ok) {
        const data = await response.json();
        if (!data.authenticated) {
          router.push('/login');
        }
      } else {
        router.push('/login');
      }
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleCheck = async () => {
    if (!text.trim()) return;

    setChecking(true);
    try {
      const response = await fetch('/api/essay/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      }
    } catch (error) {
      console.error('Check failed:', error);
    } finally {
      setChecking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle dark:bg-gradient-to-br dark:from-neutral-50 dark:to-neutral-100">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-neutral-600 font-medium">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle dark:bg-gradient-to-br dark:from-neutral-50 dark:to-neutral-100">
      <Navigation />
      <AnimatedPage>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-display text-neutral-900 flex items-center gap-3">
              <FileText className="w-8 h-8 text-primary-purple-500" />
              Essay Checker
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Comprehensive essay analysis and feedback</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnimatedCard className="p-6 lg:col-span-2">
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Enter your essay
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full h-96 px-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-indigo-500 focus:border-transparent outline-none resize-none transition-all"
                  placeholder="Paste or type your essay here..."
                />
              </div>

              <PrimaryButton
                onClick={handleCheck}
                disabled={checking || !text.trim()}
                icon={Sparkles}
                fullWidth
              >
                {checking ? 'Analyzing...' : 'Check Essay'}
              </PrimaryButton>
            </AnimatedCard>

            <div className="space-y-6">
              <AnimatedCard delay={0.1} className="p-6">
                <h3 className="text-lg font-bold font-display text-neutral-900 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary-indigo-500" />
                  What We Analyze
                </h3>
                <ul className="space-y-3 text-sm text-neutral-700">
                  {[
                    'Readability and clarity',
                    'Grammar and spelling',
                    'Essay structure',
                    'Sentence variety',
                    'Word choice',
                    'Coherence and flow'
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                      className="flex items-start"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary-indigo-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedCard>

              <AnimatedCard delay={0.2} className="p-6 bg-gradient-to-br from-primary-indigo-50 to-primary-purple-50 border-primary-indigo-200">
                <h3 className="text-lg font-bold font-display text-neutral-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary-purple-500" />
                  Writing Tips
                </h3>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {[
                    'Use transition words',
                    'Vary sentence length',
                    'Organize into paragraphs',
                    'Support main ideas'
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="flex items-start"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-purple-500 mt-2 mr-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedCard>
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-3"
              >
                <AnimatedCard className="p-6">
                  <h2 className="text-xl font-bold font-display text-neutral-900 mb-6">Essay Analysis Results</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="flex flex-col items-center"
                    >
                      <CircularProgress value={result.overallScore} size={140} strokeWidth={10} />
                      <div className="text-sm font-medium text-neutral-600 mt-4">Overall Score</div>
                    </motion.div>

                    {[
                      { label: 'Readability', value: result.readabilityScore, color: 'primary-cyan' },
                      { label: 'Grammar', value: result.grammarScore, color: 'success' },
                      { label: 'Structure', value: result.structureScore, color: 'primary-purple' }
                    ].map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className={`p-6 bg-gradient-to-br from-${metric.color}-50 to-${metric.color}-100 rounded-xl border border-${metric.color}-200`}
                      >
                        <div className={`text-sm text-${metric.color}-600 font-medium mb-2`}>{metric.label}</div>
                        <div className={`text-4xl font-bold text-${metric.color}-600`}>{metric.value}<span className="text-2xl">/100</span></div>
                      </motion.div>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold font-display text-neutral-900 mb-4 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-primary-cyan-500" />
                      Suggestions for Improvement
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.suggestions.map((suggestion, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          whileHover={{ scale: 1.02, translateX: 4 }}
                          className="flex items-start p-4 bg-gradient-to-br from-primary-cyan-50 to-primary-indigo-50 rounded-lg border border-primary-cyan-200 shadow-sm"
                        >
                          <CheckCircle2 className="w-5 h-5 text-primary-cyan-600 mt-0.5 mr-3 flex-shrink-0" />
                          <p className="text-sm text-neutral-800 leading-relaxed">{suggestion}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            )}
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
