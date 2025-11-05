'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/common/Navigation';
import { GrammarResult } from '@/lib/types';
import { AnimatedPage, AnimatedCard } from '@/components/common/AnimatedComponents';
import { PrimaryButton } from '@/components/common/Button';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#EF4444', '#F59E0B', '#3B82F6'];

export default function GrammarPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<GrammarResult | null>(null);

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
      const response = await fetch('/api/grammar/check', {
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

  const getErrorTypeData = () => {
    if (!result) return [];
    const typeCounts: Record<string, number> = {};
    result.issues.forEach(issue => {
      typeCounts[issue.type] = (typeCounts[issue.type] || 0) + 1;
    });
    return Object.entries(typeCounts).map(([name, value]) => ({ name, value }));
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
              <CheckCircle2 className="w-8 h-8 text-success-500" />
              Grammar Checker
            </h1>
            <p className="text-neutral-600 mt-2 text-lg">Check grammar, spelling, and punctuation errors</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnimatedCard className="p-6 lg:col-span-2">
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">Enter your text</label>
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
                icon={CheckCircle2}
                fullWidth
              >
                {checking ? 'Checking...' : 'Check Grammar'}
              </PrimaryButton>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-6"
                >
                  <div className={`p-6 rounded-xl border-2 mb-6 ${
                    result.issues.length === 0 ? 'bg-success-500/10 border-success-500/20' : 'bg-warning-500/10 border-warning-500/20'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      {result.issues.length === 0 ? (
                        <CheckCircle2 className="w-6 h-6 text-success-500" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-warning-500" />
                      )}
                      <h2 className="text-xl font-bold font-display text-neutral-900">
                        {result.issues.length === 0 ? 'No issues found!' : `${result.issues.length} issues detected`}
                      </h2>
                    </div>
                    <p className="text-sm text-neutral-700">Grammar score: {result.score}/100</p>
                  </div>

                  {result.issues.length > 0 && (
                    <div className="space-y-4">
                      {result.issues.map((issue, index) => (
                        <AnimatedCard key={index} delay={index * 0.05} className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                                  issue.type === 'grammar' ? 'bg-error-500/10 text-error-500' :
                                  issue.type === 'spelling' ? 'bg-warning-500/10 text-warning-500' :
                                  'bg-info-500/10 text-info-500'
                                }`}>
                                  {issue.type.toUpperCase()}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  issue.severity === 'high' ? 'bg-error-500/10 text-error-500' :
                                  issue.severity === 'medium' ? 'bg-warning-500/10 text-warning-500' :
                                  'bg-neutral-200 text-neutral-700'
                                }`}>
                                  {issue.severity}
                                </span>
                              </div>
                              <p className="text-sm text-neutral-900 mb-2">{issue.message}</p>
                            </div>
                          </div>
                          <div className="mt-3 pt-3 border-t border-neutral-200">
                            <span className="text-xs font-medium text-neutral-600">Suggestions: </span>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {issue.suggestions.map((suggestion, i) => (
                                <span key={i} className="text-sm text-success-500 font-medium bg-success-500/10 px-2 py-1 rounded">{suggestion}</span>
                              ))}
                            </div>
                          </div>
                        </AnimatedCard>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatedCard>

            {result && result.issues.length > 0 && (
              <AnimatedCard delay={0.2} className="p-6">
                <h3 className="text-lg font-bold font-display text-neutral-900 mb-4">Error Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getErrorTypeData()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {getErrorTypeData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  {getErrorTypeData().map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                        <span className="text-neutral-700 capitalize">{item.name}</span>
                      </div>
                      <span className="text-neutral-900 font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </AnimatedCard>
            )}
          </div>
        </div>
      </AnimatedPage>
    </div>
  );
}
