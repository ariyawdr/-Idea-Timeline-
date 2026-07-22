/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import IdeaForm from './components/IdeaForm';
import Timeline from './components/Timeline';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import { useAuth, LoginScreen } from './components/Auth';
import { toPersianNumbers } from './utils';
import { useIdeas } from './useIdeas';
import { AboutPage, ContactPage, FAQPage, ChangelogPage, ExtensionsPage } from './components/StaticPages';
import { LayoutDashboard, ListTodo, PlusCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { user, loading: authLoading, signInWithGoogle, logOut, deleteAccount } = useAuth();
  const { ideas, loading: ideasLoading } = useIdeas();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'timeline' | 'add' | 'about' | 'contact' | 'faq' | 'changelog' | 'extensions'>('dashboard');

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background gradients for visual appeal */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-[100px] -z-10 pointer-events-none fixed"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400/20 dark:bg-purple-600/20 blur-[100px] -z-10 pointer-events-none fixed"></div>

      {user && <Header user={user} onLogOut={logOut} onDeleteAccount={deleteAccount} activeTab={activeTab} onNavigate={(tab) => setActiveTab(tab as any)} />}

      <main className={user ? "flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-28 md:pb-12 flex flex-col" : "flex-1 w-full flex flex-col"}>
        
        {user ? (
          <>
            {/* Floating Navigation Tabs (Mobile Only) */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex md:hidden items-center justify-center gap-1.5 sm:gap-3 glass-panel px-2 py-2 sm:px-4 sm:py-3 rounded-[2rem] shadow-2xl w-[92%] sm:w-auto max-w-lg">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex flex-1 sm:flex-none items-center justify-center gap-2 px-3 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300'}`}
              >
                <LayoutDashboard size={18} />
                <span className="hidden sm:inline">داشبورد</span>
              </button>
              <button
                onClick={() => setActiveTab('timeline')}
                className={`flex flex-1 sm:flex-none items-center justify-center gap-2 px-3 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${activeTab === 'timeline' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300'}`}
              >
                <ListTodo size={18} />
                <span className="hidden sm:inline">ایده‌ها</span>
                {ideas && ideas.length > 0 && (
                  <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full mr-1 ${activeTab === 'timeline' ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-700'}`}>
                    {toPersianNumbers(ideas.length)}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('add')}
                className={`flex flex-1 sm:flex-none items-center justify-center gap-2 px-3 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${activeTab === 'add' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-emerald-600 dark:text-emerald-400'}`}
              >
                <PlusCircle size={18} />
                <span className="hidden sm:inline">ایده جدید</span>
              </button>
            </div>

            <div className="relative min-h-[500px]">
              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                  >
                    <Dashboard ideas={ideas} onNavigate={(tab) => setActiveTab(tab as any)} />
                  </motion.div>
                )}

                {activeTab === 'timeline' && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 rounded-full bg-indigo-500 block"></span>
                      <h2 className="text-2xl font-bold">مدیریت ایده‌ها</h2>
                    </div>
                    <Timeline />
                  </motion.div>
                )}

                {activeTab === 'add' && (
                  <motion.div
                    key="add"
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 rounded-full bg-emerald-500 block"></span>
                      <h2 className="text-2xl font-bold">ایده جدیدی در ذهن دارید؟</h2>
                    </div>
                    <div className="glass-panel rounded-3xl p-6 sm:p-8">
                      <IdeaForm onSuccess={() => setActiveTab('timeline')} />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'about' && <AboutPage key="about" />}
                {activeTab === 'contact' && <ContactPage key="contact" />}
                {activeTab === 'faq' && <FAQPage key="faq" />}
                {activeTab === 'changelog' && <ChangelogPage key="changelog" />}
                {activeTab === 'extensions' && <ExtensionsPage key="extensions" />}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <AnimatePresence mode="wait">
             <motion.div
                key="login"
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
             >
                <LoginScreen onSignIn={signInWithGoogle} />
             </motion.div>
          </AnimatePresence>
        )}
      </main>

      {user && <Footer onNavigate={setActiveTab} />}
    </div>
  );
}


