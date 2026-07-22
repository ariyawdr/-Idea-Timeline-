import { Heart, Github, Twitter, Instagram, Linkedin, Send, LayoutDashboard, ListTodo, PlusCircle, Info, Phone, HelpCircle, LifeBuoy } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-12">
          
          {/* Brand & Status & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-3">
                تایم‌لاین ایده‌ها
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                پلتفرمی ابری و امن برای ثبت، سازماندهی و پیگیری ایده‌های خلاقانه شما. 
                ما به شما کمک می‌کنیم تا ایده‌هایتان را به واقعیت تبدیل کنید.
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-slate-400 pt-2">
              <a href="#" className="p-2 rounded-full hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-400 transition-all bg-slate-50 dark:bg-slate-800/50" aria-label="Telegram">
                <Send size={18} />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-pink-50 hover:text-pink-600 dark:hover:bg-pink-900/30 dark:hover:text-pink-400 transition-all bg-slate-50 dark:bg-slate-800/50" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-all bg-slate-50 dark:bg-slate-800/50" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-all bg-slate-50 dark:bg-slate-800/50" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-900/30 dark:hover:text-blue-500 transition-all bg-slate-50 dark:bg-slate-800/50" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              منابع و راهنما
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  درباره برنامه
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  تماس با ما
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  سوالات متداول (FAQ)
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              توسعه و امکانات
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <button onClick={() => onNavigate('changelog')} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  تغییرات پروژه (Changelog)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('extensions')} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2">
                  افزونه‌ها و یکپارچه‌سازی
                  <span className="text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 px-1.5 py-0.5 rounded font-bold">بزودی</span>
                </button>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p>پروژه متن‌باز در گیت‌هاب. کپی، بازنشر و توسعه آزاد است.</p>
            <div className="hidden md:block w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            <div className="flex items-center gap-1.5 font-medium">
              <span>طراحی شده با</span>
              <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" />
              <span>برای برنامه‌نویسان</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span dir="ltr" className="font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">v1.1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
