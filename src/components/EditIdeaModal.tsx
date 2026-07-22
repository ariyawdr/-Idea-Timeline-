import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { type Idea } from '../useIdeas';
import { CATEGORIES, PRIORITIES, EFFORTS, IMPACTS } from '../utils';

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
  const [effort, setEffort] = useState(EFFORTS[0].id);
  const [impact, setImpact] = useState(IMPACTS[0].id);
  const [targetAudience, setTargetAudience] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (idea && isOpen) {
      setTitle(idea.title);
      setDescription(idea.description);
      setCategory(idea.category);
      setPriority(idea.priority || PRIORITIES[0].id);
      setEffort(idea.effort || EFFORTS[0].id);
      setImpact(idea.impact || IMPACTS[0].id);
      setTargetAudience(idea.targetAudience || '');
      setEstimatedCost(idea.estimatedCost || '');
      setTagsStr(idea.tags ? idea.tags.join('، ') : '');
      setProgress(idea.progress || 0);
    }
  }, [idea, isOpen]);

  if (!isOpen || !idea) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !idea.id) return;

    try {
      const tags = tagsStr.split(/[,،]/).map(t => t.trim()).filter(t => t);
      await onUpdate(idea.id, {
        title: title.trim(),
        description: description.trim(),
        category,
        priority: priority as any,
        effort: effort as any,
        impact: impact as any,
        targetAudience: targetAudience.trim(),
        estimatedCost: estimatedCost.trim(),
        tags,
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
      
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="shrink-0 flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 z-10 bg-white dark:bg-slate-900 rounded-t-3xl">
          <h2 className="text-xl font-bold">ویرایش ایده</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:bg-slate-800 transition-colors opacity-70 hover:opacity-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <form id="edit-idea-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-title">عنوان ایده</label>
                <input
                  id="edit-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-description">شرح ایده</label>
                <textarea
                  id="edit-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full h-32 bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-targetAudience">مخاطب هدف</label>
                <input
                  id="edit-targetAudience"
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-estimatedCost">برآورد هزینه</label>
                <input
                  id="edit-estimatedCost"
                  type="text"
                  value={estimatedCost}
                  onChange={(e) => setEstimatedCost(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-category">دسته‌بندی</label>
                <select
                  id="edit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id} className="dark:bg-slate-800">{cat.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-priority">اولویت</label>
                <select
                  id="edit-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  {PRIORITIES.map(p => (
                    <option key={p.id} value={p.id} className="dark:bg-slate-800">{p.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-effort">تلاش مورد نیاز</label>
                <select
                  id="edit-effort"
                  value={effort}
                  onChange={(e) => setEffort(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  {EFFORTS.map(e => (
                    <option key={e.id} value={e.id} className="dark:bg-slate-800">{e.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-impact">میزان تاثیرگذاری</label>
                <select
                  id="edit-impact"
                  value={impact}
                  onChange={(e) => setImpact(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  {IMPACTS.map(i => (
                    <option key={i.id} value={i.id} className="dark:bg-slate-800">{i.label}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 opacity-80" htmlFor="edit-tags">برچسب‌ها</label>
                <input
                  id="edit-tags"
                  type="text"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
              
              {idea.status !== 'raw' && (
                <div className="md:col-span-2">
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
            </div>
          </form>
        </div>
        
        <div className="shrink-0 p-6 border-t border-slate-100 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-center justify-end gap-3 bg-white dark:bg-slate-900 rounded-b-3xl z-10">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-medium opacity-70 hover:opacity-100 transition-all bg-slate-200 dark:bg-slate-800"
          >
            انصراف
          </button>
          <button
            type="submit"
            form="edit-idea-form"
            disabled={!title.trim() || !description.trim()}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all disabled:opacity-50"
          >
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
