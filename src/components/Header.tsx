import { useState, useRef, useEffect } from 'react';
import { Lightbulb, LogOut, User as UserIcon, ChevronDown, Mail, LayoutDashboard, ListTodo, PlusCircle, Trash2, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ThemeToggle from './ThemeToggle';
import SettingsModal from './SettingsModal';
import { User } from 'firebase/auth';

interface HeaderProps {
  user?: User | null;
  onLogOut?: () => void;
  onDeleteAccount?: () => void;
  activeTab?: string;
  onNavigate?: (tab: string) => void;
}

export default function Header({ user, onLogOut, onDeleteAccount, activeTab, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-2.5 rounded-xl shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
            <Lightbulb size={24} />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
              تایم‌لاین ایده‌ها
            </h1>
            <p className="text-xs opacity-70 mt-0.5">
              فضای شخصی شما برای ثبت، توسعه و سازماندهی ایده‌ها
            </p>
          </div>
        </div>
        
        {user && onNavigate && (
          <nav className="hidden md:flex items-center gap-1 mx-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-medium ${
                activeTab === 'dashboard' 
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <LayoutDashboard size={18} />
              داشبورد
            </button>
            <button
              onClick={() => onNavigate('timeline')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-medium ${
                activeTab === 'timeline' 
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <ListTodo size={18} />
              ایده‌ها
            </button>
            <button
              onClick={() => onNavigate('add')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-medium ${
                activeTab === 'add' 
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <PlusCircle size={18} />
              ایده جدید
            </button>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {user && <SettingsModal />}
          <ThemeToggle />
          
          {user && (
            <div className="relative mr-2" ref={menuRef}>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all border ${
                  isMenuOpen 
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300' 
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <UserIcon size={16} />
                </div>
                <span className="hidden md:inline text-sm font-medium">حساب کاربری</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 origin-top-left"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                          <UserIcon size={20} />
                        </div>
                        <div className="flex-col overflow-hidden">
                          <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                            {user.displayName || 'کاربر گرامی'}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1 text-slate-500 dark:text-slate-400">
                            <Mail size={12} className="shrink-0" />
                            <p className="text-xs truncate" dir="ltr" title={user.email || ''}>
                              {user.email || 'بدون ایمیل'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-2 flex flex-col gap-1">
                      <button 
                        onClick={() => {
                          setIsMenuOpen(false);
                          onLogOut?.();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300 transition-colors text-sm font-medium group"
                      >
                        <LogOut size={18} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors group-hover:-translate-x-1" />
                        خروج از حساب
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('آیا از حذف حساب کاربری خود اطمینان دارید؟ تمامی اطلاعات شما پاک خواهد شد و این عمل غیرقابل بازگشت است.')) {
                            setIsMenuOpen(false);
                            onDeleteAccount?.();
                          }
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors text-sm font-medium group"
                      >
                        <Trash2 size={18} className="group-hover:-translate-x-1 transition-transform" />
                        حذف حساب کاربری
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
