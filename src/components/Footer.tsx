import { Heart, Github, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-sm opacity-80 hover:opacity-100 transition-opacity">
            <span>توسعه یافته با</span>
            <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
            <span>برای ایده‌پردازان</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-indigo-500 transition-colors" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="#" className="hover:text-indigo-500 transition-colors" aria-label="Twitter">
              <Twitter size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-4 text-center md:text-right text-xs opacity-50">
          تمامی داده‌ها به صورت امن و محلی در مرورگر شما ذخیره می‌شوند.
        </div>
      </div>
    </footer>
  );
}
