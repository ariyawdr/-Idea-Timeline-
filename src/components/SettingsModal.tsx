import React, { useRef, useState, useEffect } from 'react';
import { Download, Upload, Settings, X } from 'lucide-react';
import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { type Idea } from '../useIdeas';
import { motion, AnimatePresence } from 'motion/react';

export default function SettingsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleExport = async () => {
    if (!auth.currentUser) return;
    try {
      const q = collection(db, `users/${auth.currentUser.uid}/ideas`);
      const snapshot = await getDocs(q);
      const ideas: Idea[] = [];
      snapshot.forEach(doc => ideas.push({ id: doc.id, ...doc.data() } as Idea));
      
      const dataStr = JSON.stringify(ideas, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `ideas_backup_${new Date().getTime()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed', error);
      alert('خطا در پشتیبان‌گیری');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !auth.currentUser) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      if (Array.isArray(data)) {
        if (window.confirm('آیا از بازگردانی این فایل مطمئن هستید؟ داده‌های تکراری بروزرسانی می‌شوند.')) {
          const batch = writeBatch(db);
          data.forEach((item: any) => {
            const id = item.id;
            delete item.id;
            item.userId = auth.currentUser!.uid;
            if (id) {
               const docRef = doc(db, `users/${auth.currentUser!.uid}/ideas`, id);
               batch.set(docRef, item, { merge: true });
            } else {
               const docRef = doc(collection(db, `users/${auth.currentUser!.uid}/ideas`));
               batch.set(docRef, item);
            }
          });
          await batch.commit();
          alert('اطلاعات با موفقیت بازگردانی شد.');
        }
      } else {
        alert('فایل نامعتبر است.');
      }
    } catch (error) {
      console.error('Import failed', error);
      alert('خطا در خواندن فایل.');
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="p-2 sm:p-2.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        title="تنظیمات"
      >
        <Settings size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              ref={modalRef}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <Settings size={22} className="text-indigo-500" />
                  تنظیمات سیستم
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">پشتیبان‌گیری و بازیابی داده‌ها</h3>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                          <Download size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-slate-200">پشتیبان‌گیری (Export)</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            تمامی ایده‌ها و داده‌های خود را در قالب یک فایل JSON دانلود کنید تا یک نسخه پشتیبان آفلاین داشته باشید.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={handleExport}
                        className="w-full mt-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        دریافت نسخه پشتیبان
                      </button>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                          <Upload size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-slate-200">بازیابی داده‌ها (Import)</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            فایل پشتیبان JSON خود را بارگذاری کنید تا تمامی اطلاعات به حساب کاربری شما بازگردانده شود.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full mt-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        انتخاب فایل و بازیابی
                      </button>
                      <input 
                        type="file" 
                        accept=".json" 
                        ref={fileInputRef} 
                        onChange={handleImport} 
                        className="hidden" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
