import { Download, Upload } from 'lucide-react';
import React, { useRef } from 'react';
import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { type Idea } from '../useIdeas';

export default function DataActions() {
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex items-center gap-2 mr-2 border-r border-slate-200 dark:border-slate-800 pr-4">
      <button 
        onClick={() => fileInputRef.current?.click()}
        className="p-2 sm:p-2.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        title="بازیابی اطلاعات (Import)"
      >
        <Upload size={20} />
      </button>
      <input 
        type="file" 
        accept=".json" 
        ref={fileInputRef} 
        onChange={handleImport} 
        className="hidden" 
      />
      
      <button 
        onClick={handleExport}
        className="p-2 sm:p-2.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        title="پشتیبان‌گیری (Export)"
      >
        <Download size={20} />
      </button>
    </div>
  );
}
