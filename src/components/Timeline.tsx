import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Edit3, CheckCircle2, Clock, Pin, PinOff, Search, Filter, Copy, ArrowDownUp, Flag, LayoutGrid, List, X } from 'lucide-react';
import { CATEGORIES, STATUSES, PRIORITIES, EFFORTS, IMPACTS, formatPersianDate, toPersianNumbers } from '../utils';
import EditIdeaModal from './EditIdeaModal';
import { useIdeas, Idea } from '../useIdeas';

const ExpandedText = ({ text, maxLength = 150 }: { text: string, maxLength?: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = text.length > maxLength;
  const displayText = isExpanded || !shouldTruncate ? text : text.slice(0, maxLength) + '...';

  return (
    <div>
      <p className="text-sm opacity-80 mb-2 whitespace-pre-wrap leading-relaxed">{displayText}</p>
      {shouldTruncate && (
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="text-xs font-medium text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-4"
        >
          {isExpanded ? 'نمایش کمتر' : 'ادامه مطلب'}
        </button>
      )}
    </div>
  );
};

export default function Timeline() {
  const { ideas: allIdeas, loading, deleteIdea, updateIdea } = useIdeas();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline');
  
  const [editingIdea, setEditingIdea] = useState<Idea | null>(null);

  const filteredAndSortedIdeas = useMemo(() => {
    if (!allIdeas) return [];
    return allIdeas.filter(idea => {
      const matchesSearch = idea.title.includes(searchQuery) || idea.description.includes(searchQuery);
      const matchesCategory = filterCategory === 'all' || idea.category === filterCategory;
      const matchesStatus = filterStatus === 'all' || idea.status === filterStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    }).sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return sortOrder === 'newest' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt;
    });
  }, [allIdeas, searchQuery, filterCategory, filterStatus, sortOrder]);

  const hasActiveFilters = searchQuery !== '' || filterCategory !== 'all' || filterStatus !== 'all';
  const clearFilters = () => {
    setSearchQuery('');
    setFilterCategory('all');
    setFilterStatus('all');
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (window.confirm('آیا از حذف این ایده مطمئن هستید؟')) {
      await deleteIdea(id);
    }
  };

  const updateStatus = async (id: string | undefined, newStatus: Idea['status']) => {
    if (!id) return;
    await updateIdea(id, { status: newStatus });
  };

  const togglePin = async (id: string | undefined, currentPinStatus: boolean | undefined) => {
    if (!id) return;
    await updateIdea(id, { isPinned: !currentPinStatus });
  };

  const copyToClipboard = (idea: Idea) => {
    const text = `💡 ${idea.title}\n\n${idea.description}`;
    navigator.clipboard.writeText(text);
  };

  if (!allIdeas) {
    return <div className="text-center py-10 opacity-70">در حال بارگذاری...</div>;
  }

  if (allIdeas.length === 0) {
    return (
      <div className="text-center py-16 opacity-60">
        <div className="text-4xl mb-4">💡</div>
        <p>هنوز ایده‌ای ثبت نکرده‌اید. اولین ایده خود را اضافه کنید!</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Search and Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between z-20 relative">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="جستجو در ایده‌ها..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl pr-10 pl-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto items-center">
          <div className="relative flex-1 md:flex-none">
             <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <select 
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl pr-9 pl-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none cursor-pointer min-w-[120px]"
             >
                <option value="all" className="dark:bg-slate-800">همه دسته‌ها</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id} className="dark:bg-slate-800">{c.label}</option>)}
             </select>
          </div>
          <div className="relative flex-1 md:flex-none">
             <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none cursor-pointer min-w-[120px]"
             >
                <option value="all" className="dark:bg-slate-800">همه وضعیت‌ها</option>
                {STATUSES.map(s => <option key={s.id} value={s.id} className="dark:bg-slate-800">{s.label}</option>)}
             </select>
          </div>
          <div className="flex items-center gap-1 bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shrink-0">
             <button 
               onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
               className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition-colors"
               title={sortOrder === 'newest' ? 'جدیدترین' : 'قدیمی‌ترین'}
             >
               <ArrowDownUp size={16} className={sortOrder === 'oldest' ? 'rotate-180 transition-transform' : 'transition-transform'} />
             </button>
             <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1"></div>
             <button 
               onClick={() => setViewMode('timeline')}
               className={`p-1.5 rounded-lg transition-colors ${viewMode === 'timeline' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400' : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500'}`}
               title="نمایش تایم‌لاین"
             >
               <List size={16} />
             </button>
             <button 
               onClick={() => setViewMode('grid')}
               className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400' : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500'}`}
               title="نمایش شبکه‌ای"
             >
               <LayoutGrid size={16} />
             </button>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between mb-6 px-2">
          <span className="text-sm font-medium opacity-70">
            {toPersianNumbers(filteredAndSortedIdeas.length)} نتیجه یافت شد
          </span>
          <button 
            onClick={clearFilters}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <X size={14} /> پاک کردن فیلترها
          </button>
        </div>
      )}

      {filteredAndSortedIdeas.length === 0 && hasActiveFilters && (
         <div className="text-center py-12 opacity-60 bg-slate-100/50 dark:bg-slate-900/30 rounded-3xl border border-slate-200 dark:border-slate-800 border-dashed">
            <Filter size={48} className="mx-auto mb-4 opacity-30" />
            <p>ایده‌ای با این مشخصات یافت نشد.</p>
            <button onClick={clearFilters} className="mt-4 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">نمایش همه ایده‌ها</button>
         </div>
      )}

      <div className={
        viewMode === 'timeline' 
        ? "max-w-3xl mx-auto relative before:absolute before:inset-0 before:ml-auto before:mr-5 before:-translate-x-px md:before:mr-1/2 md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-purple-500 before:to-transparent"
        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      }>
        <AnimatePresence>
          {filteredAndSortedIdeas.map((idea, index) => {
          const categoryLabel = CATEGORIES.find(c => c.id === idea.category)?.label || idea.category;
          const statusDef = STATUSES.find(s => s.id === idea.status);
          const priorityDef = PRIORITIES.find(p => p.id === idea.priority);

          return (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={viewMode === 'timeline' ? "relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active pb-8 last:pb-0" : "group h-full"}
            >
              {/* Node/Dot (Only in timeline mode) */}
              {viewMode === 'timeline' && (
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-indigo-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                </div>
              )}
              
              {/* Card */}
              <div className={
                viewMode === 'timeline'
                ? `w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel rounded-2xl p-5 hover:shadow-2xl transition-all border-r-4 ${idea.isPinned ? 'border-r-amber-400 dark:border-r-amber-500' : 'border-r-indigo-500'}`
                : `h-full glass-panel flex flex-col rounded-2xl p-5 hover:shadow-2xl transition-all border-t-4 ${idea.isPinned ? 'border-t-amber-400 dark:border-t-amber-500' : 'border-t-indigo-500'}`
              }>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg flex items-start gap-2 leading-tight pr-1">
                    {idea.isPinned && <Pin size={16} className="text-amber-500 shrink-0 fill-amber-500/20 mt-1" />}
                    <span className="line-clamp-2">{idea.title}</span>
                  </h3>
                  <div className={`text-[11px] px-2.5 py-1 rounded-full font-medium whitespace-nowrap shrink-0 ${statusDef?.color}`}>
                    {statusDef?.label}
                  </div>
                </div>
                
                <ExpandedText text={idea.description} maxLength={viewMode === 'grid' ? 120 : 200} />
                
                {idea.tags && idea.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3 mt-1">
                    {idea.tags.map(t => (
                       <span key={t} className="text-[10px] font-medium text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded">#{t}</span>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-1.5 mb-4 mt-2">
                  {idea.targetAudience && (
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">مخاطب: {idea.targetAudience}</span>
                  )}
                  {idea.estimatedCost && (
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">هزینه: {idea.estimatedCost}</span>
                  )}
                  {idea.effort && (
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">
                      تلاش: {EFFORTS.find(e => e.id === idea.effort)?.label}
                    </span>
                  )}
                  {idea.impact && (
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">
                      تاثیر: {IMPACTS.find(i => i.id === idea.impact)?.label}
                    </span>
                  )}
                </div>

                {/* Progress bar if applicable */}
                {idea.status !== 'raw' && idea.progress !== undefined && (
                  <div className="mb-4 mt-auto pt-2">
                    <div className="flex justify-between text-xs mb-1.5 opacity-70 font-medium">
                      <span>درصد پیشرفت</span>
                      <span>{toPersianNumbers(idea.progress)}٪</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className="h-full bg-gradient-to-l from-indigo-500 to-purple-500 transition-all duration-500 rounded-full"
                        style={{ width: `${idea.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <div className={`flex flex-col gap-4 mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/50 ${idea.status === 'raw' || idea.progress === undefined ? 'mt-4' : ''}`}>
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium px-2 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-md">
                        {categoryLabel}
                      </span>
                      {priorityDef && (
                         <span className={`text-[10px] flex items-center gap-1 font-medium px-2 py-1 rounded-md bg-slate-50 dark:bg-slate-800 ${
                            idea.priority === 'high' ? 'text-red-600 dark:text-red-400' : 
                            idea.priority === 'medium' ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                         }`}>
                            <Flag size={10} />
                            {priorityDef.label}
                         </span>
                      )}
                    </div>
                    <span className="text-[10px] opacity-50 font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                      {formatPersianDate(idea.createdAt)}
                    </span>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between w-full opacity-50 group-hover:opacity-100 transition-opacity bg-slate-50 dark:bg-slate-800/50 p-1.5 rounded-xl">
                    <div className="flex items-center gap-0.5">
                      <button onClick={() => togglePin(idea.id, idea.isPinned)} className={`p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all ${idea.isPinned ? 'text-amber-500' : 'text-slate-500'}`} title={idea.isPinned ? "برداشتن سنجاق" : "سنجاق کردن"}>
                        {idea.isPinned ? <PinOff size={16} /> : <Pin size={16} />}
                      </button>
                      <button onClick={() => copyToClipboard(idea)} className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all text-slate-500" title="کپی متن">
                        <Copy size={16} />
                      </button>
                      <button onClick={() => setEditingIdea(idea)} className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all text-indigo-500" title="ویرایش">
                        <Edit3 size={16} />
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-0.5 border-r border-slate-200 dark:border-slate-700 pr-1 mr-1">
                      {idea.status !== 'raw' && (
                        <button onClick={() => updateStatus(idea.id, 'raw')} className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all text-slate-500" title="تغییر به خام">
                          <Clock size={16} />
                        </button>
                      )}
                      {idea.status !== 'review' && (
                        <button onClick={() => updateStatus(idea.id, 'review')} className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all text-amber-500" title="در حال بررسی">
                          <Clock size={16} />
                        </button>
                      )}
                      {idea.status !== 'implemented' && (
                        <button onClick={() => updateStatus(idea.id, 'implemented')} className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all text-emerald-500" title="اجرا شده">
                          <CheckCircle2 size={16} />
                        </button>
                      )}
                      
                      <button onClick={() => handleDelete(idea.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 hover:shadow-sm transition-all text-red-500 ml-1" title="حذف">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        </AnimatePresence>
      </div>
      
      <EditIdeaModal 
        isOpen={!!editingIdea} 
        idea={editingIdea} 
        onClose={() => setEditingIdea(null)} 
        onUpdate={updateIdea}
      />
    </div>
  );
}
