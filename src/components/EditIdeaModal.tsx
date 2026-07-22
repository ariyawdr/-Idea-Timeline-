import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { type Idea } from '../useIdeas';
import { CATEGORIES, PRIORITIES } from '../utils';

interface EditIdeaModalProps {
  idea: Idea | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Idea>) => Promise<void>;
}

export default function EditIdeaModal({ idea, isOpen, onClose, onUpdate }: EditIdeaModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [priority, setPriority] = useState(PRIORITIES[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (idea && isOpen) {
      setTitle(idea.title);
      setDescription(idea.description);
      setCategory(idea.category);
      setPriority(idea.priority || PRIORITIES[0].id);
      setProgress(idea.progress || 0);
    }
  }, [idea, isOpen]);

  if (!isOpen || !idea) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !idea.id) return;

    try {
      await onUpdate(idea.id, {
        title: title.trim(),
        description: description.trim(),
        category,
        priority: priority as any,
        progress: idea.status === 'raw' ? 0 : progress,
      });
      onClose();
    } catch (error) {
      console.error('Failed to update idea', error);
    }
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative glass-panel rounded-3xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">ویرایش ایده</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors opacity-70 hover:opacity-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-title">عنوان ایده</label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-description">شرح ایده</label>
            <textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-category">دسته‌بندی</label>
              <select
                id="edit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id} className="dark:bg-slate-800">{cat.label}</option>
                ))}
              </select>
            </div>
            
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-priority">اولویت</label>
              <select
                id="edit-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
              >
                {PRIORITIES.map(p => (
                  <option key={p.id} value={p.id} className="dark:bg-slate-800">{p.label}</option>
                ))}
              </select>
            </div>
          </div>

          {idea.status !== 'raw' && (
            <div>
              <label className="block text-sm font-medium mb-1 opacity-80 flex justify-between">
                <span>پیشرفت</span>
                <span>{progress}٪</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="5"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>
          )}
          
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-xl font-medium opacity-70 hover:opacity-100 transition-all bg-slate-200 dark:bg-slate-800"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !description.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-all disabled:opacity-50"
            >
              ذخیره تغییرات
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
