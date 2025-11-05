'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { EnhancementResult, EnhancementType } from '@/lib/types';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton, SecondaryButton } from '@/components/common/Button';
import { Zap, Copy, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const enhancementTypes: { type: EnhancementType; label: string; description: string }[] = [
  { type: 'rewrite', label: 'Rewrite', description: 'Rewrite text with different wording' },
  { type: 'summarize', label: 'Summarize', description: 'Create a concise summary' },
  { type: 'expand', label: 'Expand', description: 'Add more detail and depth' },
  { type: 'simplify', label: 'Simplify', description: 'Make text easier to understand' },
  { type: 'professional', label: 'Professional', description: 'Convert to professional tone' },
  { type: 'casual', label: 'Casual', description: 'Convert to casual tone' },
];

export default function EnhancePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [selectedType, setSelectedType] = useState<EnhancementType>('rewrite');
  const [enhancing, setEnhancing] = useState(false);
  const [result, setResult] = useState<EnhancementResult | null>(null);
  const [copied, setCopied] = useState(false);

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

  const handleEnhance = async () => {
    if (!text.trim()) return;

    setEnhancing(true);
    try {
      const response = await fetch('/api/enhance/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, type: selectedType }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      }
    } catch (error) {
      console.error('Enhancement failed:', error);
    } finally {
      setEnhancing(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.enhancedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
              <Zap className="w-8 h-8 text-primary-cyan-500" />
              AI Text Enhancer
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Rewrite, summarize, expand, or change the tone of your text</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnimatedCard className="p-6 lg:col-span-2">
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-3">Enhancement Type</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {enhancementTypes.map((item, index) => (
                    <motion.button
                      key={item.type}
                      onClick={() => setSelectedType(item.type)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 border-2 rounded-lg text-center transition-all ${
                        selectedType === item.type
                          ? 'border-primary-indigo-500 bg-primary-indigo-50 shadow-card'
                          : 'border-neutral-300 hover:border-primary-indigo-300'
                      }`}
                    >
                      <div className="font-semibold text-neutral-900 mb-1">{item.label}</div>
                      <div className="text-xs text-neutral-600">{item.description}</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">Original Text</label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full h-64 px-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-indigo-500 focus:border-transparent outline-none resize-none transition-all"
                  placeholder="Enter your text here..."
                />
              </div>

              <PrimaryButton
                onClick={handleEnhance}
                disabled={enhancing || !text.trim()}
                icon={Zap}
                fullWidth
              >
                {enhancing ? 'Enhancing...' : 'Enhance Text'}
              </PrimaryButton>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-6"
                >
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-neutral-700">Enhanced Text</label>
                    <motion.button
                      onClick={handleCopy}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-primary-indigo-600 border border-primary-indigo-600 rounded-lg hover:bg-primary-indigo-50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </motion.button>
                  </div>
                  <div className="p-4 bg-neutral-50 dark:bg-neutral-200 border border-neutral-200 rounded-lg min-h-[16rem]">
                    <p className="text-neutral-900 leading-relaxed whitespace-pre-wrap">{result.enhancedText}</p>
                  </div>
                </motion.div>
              )}
            </AnimatedCard>

            <div className="space-y-6">
              <AnimatedCard delay={0.1} className="p-6">
                <h3 className="text-lg font-bold font-display text-neutral-900 mb-4">Enhancement Types</h3>
                <div className="space-y-4">
                  {enhancementTypes.map((item, index) => (
                    <motion.div
                      key={item.type}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      <div className="font-medium text-neutral-900">{item.label}</div>
                      <p className="text-sm text-neutral-600 mt-1">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
