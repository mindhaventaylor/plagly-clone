'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { PlagiarismResult } from '@/lib/types';
import { CircularProgress } from '@/components/common/CircularProgress';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton, SecondaryButton } from '@/components/common/Button';
import { FileText, Upload, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<PlagiarismResult | null>(null);
  const [activeTab, setActiveTab] = useState<'input' | 'results'>('input');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/session');
      if (response.ok) {
        const data = await response.json();
        if (data.authenticated) {
          setUser(data.user);
        } else {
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

    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount > user.wordLimit) {
      alert(`Text exceeds word limit of ${user.wordLimit} words`);
      return;
    }

    setChecking(true);
    try {
      const response = await fetch('/api/plagiarism/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
        setActiveTab('results');
      }
    } catch (error) {
      console.error('Check failed:', error);
    } finally {
      setChecking(false);
    }
  };

  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
  const isOverLimit = wordCount > (user?.wordLimit || 0);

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
              <FileText className="w-8 h-8 text-primary-indigo-500" />
              Plagiarism Checker
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Check your text for potential plagiarism</p>
          </div>

          <div className="bg-neutral-100 dark:bg-neutral-100 rounded-xl shadow-card border border-neutral-200">
            <div className="border-b border-neutral-200">
              <div className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('input')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-all relative ${
                    activeTab === 'input'
                      ? 'border-primary-indigo-500 text-primary-indigo-600'
                      : 'border-transparent text-neutral-600 hover:text-primary-indigo-600'
                  }`}
                >
                  Check Text
                </button>
                <button
                  onClick={() => setActiveTab('results')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-all relative ${
                    activeTab === 'results'
                      ? 'border-primary-indigo-500 text-primary-indigo-600'
                      : 'border-transparent text-neutral-600 hover:text-primary-indigo-600'
                  }`}
                  disabled={!result}
                >
                  Results
                  {result && (
                    <span className="absolute -top-1 -right-2 w-2 h-2 bg-primary-indigo-500 rounded-full"></span>
                  )}
                </button>
              </div>
            </div>

            {activeTab === 'input' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6"
              >
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-neutral-700">
                      Enter your text
                    </label>
                    <span className={`text-sm font-medium ${isOverLimit ? 'text-error-500' : 'text-neutral-600'}`}>
                      {wordCount} / {user.wordLimit} words
                    </span>
                  </div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className={`w-full h-96 px-4 py-3 bg-white dark:bg-neutral-800 border rounded-lg resize-none transition-all focus:outline-none focus:ring-2 focus:ring-primary-indigo-500 ${
                      isOverLimit ? 'border-error-500' : 'border-neutral-300'
                    }`}
                    placeholder="Paste or type your text here..."
                  />
                  {isOverLimit && (
                    <div className="flex items-center gap-2 mt-2 text-error-500 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      Text exceeds word limit
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <SecondaryButton icon={Upload}>
                    Upload File
                  </SecondaryButton>
                  <PrimaryButton
                    onClick={handleCheck}
                    disabled={checking || !text.trim() || isOverLimit}
                    icon={checking ? undefined : CheckCircle2}
                  >
                    {checking ? 'Checking...' : 'Check for Plagiarism'}
                  </PrimaryButton>
                </div>
              </motion.div>
            )}

            {activeTab === 'results' && result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6"
              >
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold font-display text-neutral-900">Plagiarism Report</h2>
                    <div className="text-sm text-neutral-600">
                      {new Date(result.timestamp).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <AnimatedCard delay={0} hover={false} className="p-6 flex flex-col items-center">
                      <CircularProgress value={100 - result.overallScore} label="Originality" />
                      <div className="mt-4 text-center">
                        <div className="text-sm font-medium text-neutral-600">Overall Score</div>
                        <div className="text-2xl font-bold gradient-text">{result.overallScore}% Match</div>
                      </div>
                    </AnimatedCard>

                    <AnimatedCard delay={0.08} hover={false} className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <FileText className="w-10 h-10 text-primary-cyan-500" />
                        <div className="text-right">
                          <div className="text-3xl font-bold font-display text-neutral-900">{result.wordCount}</div>
                          <div className="text-sm text-neutral-600">Words</div>
                        </div>
                      </div>
                    </AnimatedCard>

                    <AnimatedCard delay={0.16} hover={false} className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <AlertCircle className="w-10 h-10 text-warning-500" />
                        <div className="text-right">
                          <div className="text-3xl font-bold font-display text-neutral-900">{result.matches.length}</div>
                          <div className="text-sm text-neutral-600">Matches Found</div>
                        </div>
                      </div>
                    </AnimatedCard>
                  </div>

                  {result.matches.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold font-display text-neutral-900 mb-4">Matches Detected</h3>
                      <div className="space-y-4">
                        {result.matches.map((match, index) => (
                          <AnimatedCard key={index} delay={index * 0.05} className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="font-semibold text-neutral-900">{match.source}</div>
                                <a
                                  href={match.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-primary-indigo-600 hover:text-primary-indigo-700 flex items-center gap-1 mt-1"
                                >
                                  {match.url}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                              <div className="px-3 py-1 bg-error-500/10 text-error-500 rounded-full text-sm font-semibold">
                                {match.similarity}%
                              </div>
                            </div>
                            <p className="text-sm text-neutral-700 bg-neutral-50 dark:bg-neutral-200 p-3 rounded-lg border border-neutral-200">
                              {match.matchedText}
                            </p>
                          </AnimatedCard>
                        ))}
                      </div>
                    </div>
                  )}

                  {result.matches.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-8 bg-success-500/10 border border-success-500/20 rounded-xl text-center"
                    >
                      <CheckCircle2 className="w-16 h-16 text-success-500 mx-auto mb-4" />
                      <div className="text-success-500 font-semibold text-lg">No plagiarism detected!</div>
                      <div className="text-sm text-success-500/80 mt-2">Your text appears to be original.</div>
                    </motion.div>
                  )}
                </div>

                <SecondaryButton
                  onClick={() => {
                    setActiveTab('input');
                    setResult(null);
                    setText('');
                  }}
                >
                  Check Another Text
                </SecondaryButton>
              </motion.div>
            )}
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
