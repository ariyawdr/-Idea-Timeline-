import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useIdeas } from '../useIdeas';
import { CATEGORIES, PRIORITIES, EFFORTS, IMPACTS } from '../utils';

interface IdeaFormProps {
  onSuccess?: () => void;
}

export default function IdeaForm({ onSuccess }: IdeaFormProps) {
  const { addIdea } = useIdeas();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [priority, setPriority] = useState(PRIORITIES[0].id);
  
  // New fields
  const [effort, setEffort] = useState(EFFORTS[0].id);
  const [impact, setImpact] = useState(IMPACTS[0].id);
  const [targetAudience, setTargetAudience] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      const tags = tagsStr.split(/[,،]/).map(t => t.trim()).filter(t => t);
      await addIdea({
        title: title.trim(),
        description: description.trim(),
        category,
        priority: priority as any,
        effort: effort as any,
        impact: impact as any,
        targetAudience: targetAudience.trim(),
        estimatedCost: estimatedCost.trim(),
        tags,
        status: 'raw',
        isPinned: false
      });
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0].id);
      setPriority(PRIORITIES[0].id);
      setEffort(EFFORTS[0].id);
      setImpact(IMPACTS[0].id);
      setTargetAudience('');
      setEstimatedCost('');
      setTagsStr('');
      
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="title">عنوان ایده</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
            placeholder="مثلاً: طراحی پلتفرم آموزش..."
            required
          />
        </div>
        
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="description">شرح ایده (جزئیات، اهداف)</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-32 bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none placeholder:text-slate-400"
            placeholder="شرح مختصری از ایده را بنویسید..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="targetAudience">مخاطب هدف</label>
          <input
            id="targetAudience"
            type="text"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
            placeholder="مثلاً: دانشجویان، کسب‌وکارهای کوچک"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="estimatedCost">برآورد هزینه اولیه</label>
          <input
            id="estimatedCost"
            type="text"
            value={estimatedCost}
            onChange={(e) => setEstimatedCost(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
            placeholder="مثلاً: ۲۰ میلیون تومان / رایگان"
          />
        </div>

        <div>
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

        <div>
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

        <div>
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="effort">تلاش مورد نیاز</label>
          <select
            id="effort"
            value={effort}
            onChange={(e) => setEffort(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {EFFORTS.map(e => (
              <option key={e.id} value={e.id} className="dark:bg-slate-800">{e.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="impact">میزان تاثیرگذاری (Impact)</label>
          <select
            id="impact"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
          >
            {IMPACTS.map(i => (
              <option key={i.id} value={i.id} className="dark:bg-slate-800">{i.label}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5 opacity-80" htmlFor="tags">برچسب‌ها (با ویرگول جدا کنید)</label>
          <input
            id="tags"
            type="text"
            value={tagsStr}
            onChange={(e) => setTagsStr(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
            placeholder="وب، خلاقانه، ابزار..."
          />
        </div>
      </div>
      
      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="submit"
          disabled={isSubmitting || !title.trim() || !description.trim()}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[200px] gap-2"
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
