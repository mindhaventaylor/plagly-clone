'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { Citation, CitationStyle, SourceType } from '@/lib/types';
import citationStyles from '@/data/citation-styles.json';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton, SecondaryButton } from '@/components/common/Button';
import { BookOpen, Copy, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#4F46E5', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B'];

export default function CitationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [sourceType, setSourceType] = useState<SourceType>('URL');
  const [sourceInput, setSourceInput] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<CitationStyle>('APA');
  const [generating, setGenerating] = useState(false);
  const [citation, setCitation] = useState<Citation | null>(null);
  const [copied, setCopied] = useState(false);

  // Mock data for citation style popularity
  const styleUsageData = [
    { name: 'APA', usage: 45 },
    { name: 'MLA', usage: 35 },
    { name: 'Chicago', usage: 30 },
    { name: 'Harvard', usage: 25 },
    { name: 'IEEE', usage: 20 },
  ];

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

  const handleGenerate = async () => {
    if (!sourceInput.trim()) return;

    setGenerating(true);
    try {
      const response = await fetch('/api/citation/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ style: selectedStyle, sourceType, sourceInput }),
      });

      if (response.ok) {
        const data = await response.json();
        setCitation(data);
        setStep(3);
      }
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (citation) {
      navigator.clipboard.writeText(citation.formattedCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSourceInput('');
    setCitation(null);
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
              <BookOpen className="w-8 h-8 text-primary-purple-500" />
              Citation Generator
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Generate citations in 10+ academic styles</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <AnimatedCard className="p-6 lg:col-span-2">
              {/* Progress Steps */}
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center space-x-4">
                  {[1, 2, 3].map((num) => (
                    <motion.div key={num} className="flex items-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: num * 0.1 }}>
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                        step >= num ? 'bg-gradient-primary text-white shadow-card' : 'bg-neutral-200 text-neutral-400'
                      }`}>
                        {num}
                      </div>
                      {num < 3 && (
                        <div className={`w-16 h-1 mx-2 rounded-full transition-all ${
                          step > num ? 'bg-gradient-primary' : 'bg-neutral-200'
                        }`}></div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Step 1: Source Input */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-2xl font-bold font-display text-neutral-900 mb-6">Step 1: Enter Your Source</h2>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-neutral-700 mb-3">Source Type</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {(['URL', 'DOI', 'ISBN', 'Text'] as SourceType[]).map((type) => (
                        <motion.button
                          key={type}
                          onClick={() => setSourceType(type)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 border-2 rounded-lg text-center font-medium transition-all ${
                            sourceType === type
                              ? 'border-primary-indigo-500 bg-primary-indigo-50 text-primary-indigo-600 shadow-card'
                              : 'border-neutral-300 text-neutral-700 hover:border-primary-indigo-300'
                          }`}
                        >
                          {type}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      {sourceType === 'URL' && 'Enter URL'}
                      {sourceType === 'DOI' && 'Enter DOI'}
                      {sourceType === 'ISBN' && 'Enter ISBN'}
                      {sourceType === 'Text' && 'Enter source information'}
                    </label>
                    <input
                      type="text"
                      value={sourceInput}
                      onChange={(e) => setSourceInput(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-indigo-500 focus:border-transparent outline-none transition-all"
                      placeholder={
                        sourceType === 'URL' ? 'https://example.com/article' :
                        sourceType === 'DOI' ? '10.1234/example.doi' :
                        sourceType === 'ISBN' ? '978-3-16-148410-0' :
                        'Enter custom source text'
                      }
                    />
                  </div>

                  <PrimaryButton
                    onClick={() => setStep(2)}
                    disabled={!sourceInput.trim()}
                    icon={ArrowRight}
                    fullWidth
                  >
                    Continue to Citation Style
                  </PrimaryButton>
                </motion.div>
              )}

              {/* Step 2: Style Selection */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-2xl font-bold font-display text-neutral-900 mb-6">Step 2: Select Citation Style</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-h-96 overflow-y-auto">
                    {Object.entries(citationStyles).map(([key, style]) => (
                      <motion.button
                        key={key}
                        onClick={() => setSelectedStyle(key as CitationStyle)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          selectedStyle === key
                            ? 'border-primary-indigo-500 bg-primary-indigo-50 shadow-card'
                            : 'border-neutral-200 hover:border-primary-indigo-300'
                        }`}
                      >
                        <div className="font-bold text-neutral-900 mb-1">{style.name}</div>
                        <div className="text-sm text-neutral-600 mb-2">{style.description}</div>
                        <div className="text-xs text-neutral-700 bg-neutral-100 p-2 rounded mt-2 font-mono">
                          {style.example}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <SecondaryButton onClick={() => setStep(1)} icon={ArrowLeft} className="flex-1">
                      Back
                    </SecondaryButton>
                    <PrimaryButton
                      onClick={handleGenerate}
                      disabled={generating}
                      icon={CheckCircle}
                      className="flex-1"
                    >
                      {generating ? 'Generating...' : 'Generate Citation'}
                    </PrimaryButton>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Citation Result */}
              {step === 3 && citation && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-2xl font-bold font-display text-neutral-900 mb-6">Step 3: Your Citation</h2>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-neutral-700">
                        {(citationStyles as any)[citation.style].name}
                      </label>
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
                            Copy Citation
                          </>
                        )}
                      </motion.button>
                    </div>
                    <div className="p-4 bg-neutral-50 dark:bg-neutral-200 rounded-lg border border-neutral-200">
                      <p className="text-neutral-900 font-mono text-sm leading-relaxed">
                        {citation.formattedCitation}
                      </p>
                    </div>
                  </div>

                  <AnimatedCard delay={0.1} hover={false} className="p-4 bg-info-500/10 border border-info-500/20 mb-6">
                    <h3 className="font-semibold text-neutral-900 mb-2">Citation Details</h3>
                    <div className="space-y-1 text-sm text-neutral-700">
                      {citation.metadata.title && <p><span className="font-medium">Title:</span> {citation.metadata.title}</p>}
                      {citation.metadata.author && <p><span className="font-medium">Author:</span> {citation.metadata.author}</p>}
                      {citation.metadata.year && <p><span className="font-medium">Year:</span> {citation.metadata.year}</p>}
                      {citation.metadata.publisher && <p><span className="font-medium">Publisher:</span> {citation.metadata.publisher}</p>}
                    </div>
                  </AnimatedCard>

                  <PrimaryButton onClick={handleReset} fullWidth>
                    Generate Another Citation
                  </PrimaryButton>
                </motion.div>
              )}
            </AnimatedCard>

            {/* Citation Style Usage Chart */}
            <AnimatedCard delay={0.1} className="p-6">
              <h3 className="text-lg font-bold font-display text-neutral-900 mb-4">Popular Citation Styles</h3>
              <p className="text-sm text-neutral-600 mb-6">Most commonly used academic citation formats</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={styleUsageData} layout="vertical" margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--neutral-200)" />
                    <XAxis type="number" stroke="var(--neutral-600)" style={{ fontSize: '12px' }} />
                    <YAxis dataKey="name" type="category" stroke="var(--neutral-600)" style={{ fontSize: '12px' }} width={60} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--neutral-100)', 
                        border: '1px solid var(--neutral-200)', 
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Bar dataKey="usage" radius={[0, 8, 8, 0]}>
                      {styleUsageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-neutral-600 mt-4 text-center">Usage percentage in academic publications</p>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
