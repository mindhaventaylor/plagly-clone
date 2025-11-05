'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const response = await fetch('/api/auth/session');
      if (response.ok) {
        const data = await response.json();
        if (data.authenticated) {
          setUser(data.user);
        }
      }
    } catch (error) {
      console.error('Session check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { href: '/dashboard', label: 'Plagiarism Checker' },
    { href: '/citation', label: 'Citation Generator' },
    { href: '/enhance', label: 'AI Enhancer' },
    { href: '/grammar', label: 'Grammar' },
    { href: '/essay', label: 'Essay Checker' },
    { href: '/ai-detector', label: 'AI Detector' },
  ];

  return (
    <nav className="bg-neutral-50 dark:bg-neutral-100 border-b border-neutral-200 dark:border-neutral-300 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold font-display gradient-text">Plagly</span>
            </Link>

            {user && (
              <div className="hidden lg:flex space-x-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      isActive(link.href)
                        ? 'text-primary-indigo-600 bg-primary-indigo-50 dark:bg-primary-indigo-900/20'
                        : 'text-neutral-700 dark:text-neutral-700 hover:text-primary-indigo-600 hover:bg-primary-indigo-50/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            {!loading && (
              <>
                {user ? (
                  <div className="hidden md:flex items-center space-x-4">
                    <div className="text-sm">
                      <div className="font-medium text-neutral-900">{user.name}</div>
                      <div className="text-neutral-600 capitalize text-xs">{user.plan} Plan</div>
                    </div>
                    <motion.button
                      onClick={handleLogout}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 text-sm font-medium text-primary-indigo-600 bg-primary-indigo-50 dark:bg-primary-indigo-900/20 rounded-lg hover:bg-primary-indigo-100 transition-colors"
                    >
                      Logout
                    </motion.button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="hidden md:inline-block px-4 py-2 text-sm font-medium text-white bg-gradient-primary rounded-lg hover:shadow-card-hover transition-shadow"
                  >
                    Login
                  </Link>
                )}
              </>
            )}

            {/* Mobile menu button */}
            {user && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-neutral-700 hover:bg-neutral-200 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && user && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-neutral-200 dark:border-neutral-300 bg-neutral-50 dark:bg-neutral-100"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive(link.href)
                      ? 'text-primary-indigo-600 bg-primary-indigo-50'
                      : 'text-neutral-700 hover:text-primary-indigo-600 hover:bg-primary-indigo-50/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="md:hidden pt-4 mt-4 border-t border-neutral-200">
                <div className="text-sm mb-3">
                  <div className="font-medium text-neutral-900">{user.name}</div>
                  <div className="text-neutral-600 capitalize text-xs">{user.plan} Plan</div>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-sm font-medium text-primary-indigo-600 bg-primary-indigo-50 rounded-lg hover:bg-primary-indigo-100 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
