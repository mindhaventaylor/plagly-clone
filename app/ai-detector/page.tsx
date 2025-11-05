'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { AIDetectorResult } from '@/lib/types';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton } from '@/components/common/Button';
import { CircularProgress } from '@/components/common/CircularProgress';
import { Brain, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIDetectorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<AIDetectorResult | null>(null);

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
      const response = await fetch('/api/ai-detector/check', {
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
              <Brain className="w-8 h-8 text-primary-purple-500" />
              AI Content Detector
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Detect if text was written by AI or human</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AnimatedCard className="p-6">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Enter text to analyze
                  </label>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full h-96 px-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-indigo-500 focus:border-transparent outline-none resize-none transition-all"
                    placeholder="Paste or type your text here..."
                  />
                </div>

                <PrimaryButton
                  onClick={handleCheck}
                  disabled={checking || !text.trim()}
                  icon={Brain}
                  fullWidth
                >
                  {checking ? 'Analyzing...' : 'Detect AI Content'}
                </PrimaryButton>
              </AnimatedCard>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <AnimatedCard delay={0.1} className="p-6 mt-6">
                    <h2 className="text-2xl font-bold font-display text-neutral-900 mb-6">Detection Results</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="flex flex-col items-center">
                        <CircularProgress 
                          value={result.aiProbability} 
                          size={140}
                          label="AI Probability"
                        />
                      </div>
                      <div className="flex flex-col items-center">
                        <CircularProgress 
                          value={result.humanProbability} 
                          size={140}
                          label="Human Probability"
                        />
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 }}
                      className={`p-6 rounded-xl border-2 ${
                        result.aiProbability > 70 ? 'bg-error-500/10 border-error-500/20' :
                        result.aiProbability > 40 ? 'bg-warning-500/10 border-warning-500/20' :
                        'bg-success-500/10 border-success-500/20'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        {result.aiProbability > 70 ? (
                          <AlertTriangle className="w-6 h-6 text-error-500" />
                        ) : result.aiProbability > 40 ? (
                          <Info className="w-6 h-6 text-warning-500" />
                        ) : (
                          <CheckCircle2 className="w-6 h-6 text-success-500" />
                        )}
                        <div className={`text-lg font-bold ${
                          result.aiProbability > 70 ? 'text-error-500' :
                          result.aiProbability > 40 ? 'text-warning-500' :
                          'text-success-500'
                        }`}>
                          {result.aiProbability > 70 ? 'Likely AI-Generated' :
                           result.aiProbability > 40 ? 'Mixed Characteristics' :
                           'Likely Human-Written'}
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {result.analysis}
                      </p>
                    </motion.div>

                    <AnimatedCard delay={0.3} hover={false} className="mt-6 p-4 bg-info-500/10 border border-info-500/20">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-info-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-neutral-900 mb-1">Important Note</p>
                          <p className="text-sm text-neutral-700">
                            AI detection is not 100% accurate. Use this as one factor among many in your evaluation. Results should be interpreted with caution and context.
                          </p>
                        </div>
                      </div>
                    </AnimatedCard>
                  </AnimatedCard>
                </motion.div>
              )}
            </div>

            <div className="space-y-6">
              <AnimatedCard delay={0.1} className="p-6">
                <h3 className="text-lg font-bold font-display text-neutral-900 mb-4">How It Works</h3>
                <ul className="space-y-3 text-sm text-neutral-700">
                  {[
                    'Analyzes writing patterns',
                    'Checks sentence structure',
                    'Evaluates vocabulary usage',
                    'Detects consistency patterns',
                    'Identifies stylistic markers'
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                      className="flex items-start gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-primary mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedCard>

              <AnimatedCard delay={0.2} className="p-6 bg-warning-500/10 border border-warning-500/20">
                <div className="flex items-start gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-warning-500 flex-shrink-0 mt-0.5" />
                  <h3 className="text-lg font-bold font-display text-neutral-900">Important Limitations</h3>
                </div>
                <p className="text-sm text-neutral-700 mb-3">
                  This tool provides probability estimates, not definitive proof. Many factors can affect results:
                </p>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {[
                    'Writing style variations',
                    'Non-native speakers',
                    'Formal vs casual tone',
                    'Content editing'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-warning-500 mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
