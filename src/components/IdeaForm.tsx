import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useIdeas } from '../useIdeas';
import { CATEGORIES, PRIORITIES } from '../utils';

interface IdeaFormProps {
  onSuccess?: () => void;
}

export default function IdeaForm({ onSuccess }: IdeaFormProps) {
  const { addIdea } = useIdeas();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [priority, setPriority] = useState(PRIORITIES[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await addIdea({
        title: title.trim(),
        description: description.trim(),
        category,
        priority: priority as any,
        status: 'raw',
        isPinned: false
      });
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0].id);
      setPriority(PRIORITIES[0].id);
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Failed to add idea', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="title">عنوان ایده</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
          placeholder="مثلاً: طراحی پلتفرم آموزش زبان مبتنی بر هوش مصنوعی"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="description">شرح ایده</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full h-32 bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none placeholder:text-slate-400"
          placeholder="شرح مختصری از ایده، اهداف و نیازمندی‌های اولیه آن را بنویسید..."
          required
        />
      </div>

      <div className="flex flex-col sm:flex-row items-end gap-4">
        <div className="w-full sm:flex-1">
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="category">دسته‌بندی</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id} className="dark:bg-slate-800">{cat.label}</option>
            ))}
          </select>
        </div>

        <div className="w-full sm:flex-1">
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="priority">اولویت</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {PRIORITIES.map(p => (
              <option key={p.id} value={p.id} className="dark:bg-slate-800">{p.label}</option>
            ))}
          </select>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting || !title.trim() || !description.trim()}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[150px] gap-2"
        >
          {isSubmitting ? 'در حال ثبت...' : (
            <>
              <Plus size={18} />
              ثبت ایده
            </>
          )}
        </button>
      </div>
    </form>
  );
}
