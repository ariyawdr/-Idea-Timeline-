import { useMemo } from 'react';
import { type Idea } from '../useIdeas';
import { CATEGORIES, STATUSES, PRIORITIES, formatPersianDate, toPersianNumbers } from '../utils';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';
import { Lightbulb, Clock, CheckCircle2, LayoutGrid, ArrowUpRight, Target, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  ideas: Idea[] | undefined;
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ ideas, onNavigate }: DashboardProps) {
  if (!ideas) {
    return <div className="text-center py-20 opacity-70">در حال بارگذاری داشبورد...</div>;
  }

  // Stats calculation
  const total = ideas.length;
  const raw = ideas.filter(i => i.status === 'raw').length;
  const review = ideas.filter(i => i.status === 'review').length;
  const implemented = ideas.filter(i => i.status === 'implemented').length;
  
  // Calculate total progress percentage
  const totalProgress = ideas.length > 0 
    ? Math.round(ideas.reduce((acc, curr) => acc + (curr.progress || 0), 0) / ideas.length) 
    : 0;

  // Chart data: Categories
  const categoryData = CATEGORIES.map(cat => ({
    name: cat.label,
    value: ideas.filter(i => i.category === cat.id).length,
    color: '#6366f1' // default indigo, will colorize in render
  })).filter(d => d.value > 0);

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];

  // Chart data: Priority
  const priorityData = PRIORITIES.map(p => ({
    name: p.label,
    value: ideas.filter(i => i.priority === p.id).length,
    fill: p.id === 'high' ? '#ef4444' : p.id === 'medium' ? '#f59e0b' : '#10b981'
  })).filter(d => d.value > 0);

  // Recent 3 ideas
  const recentIdeas = [...ideas].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3);

  // Stats cards configuration
  const statCards = [
    { label: 'کل ایده‌ها', value: total, icon: LayoutGrid, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { label: 'ایده خام', value: raw, icon: Lightbulb, color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-500/10' },
    { label: 'در حال بررسی', value: review, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'اجرا شده', value: implemented, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome / Progress Widget */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="z-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">خوش آمدید! آماده پرورش ایده‌های جدید هستید؟</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl">
            شما تا کنون <strong className="text-indigo-500">{toPersianNumbers(total)}</strong> ایده ثبت کرده‌اید. 
            با بررسی مستمر و برنامه‌ریزی، ایده‌های اولیه خود را به واقعیت تبدیل کنید.
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-white/50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 z-10 w-full md:w-auto">
          <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
            <Target size={28} />
          </div>
          <div>
            <div className="text-xs font-medium opacity-70 mb-1">میانگین پیشرفت ایده‌ها</div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold">{toPersianNumbers(totalProgress)}٪</span>
            </div>
            <div className="w-full sm:w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-indigo-500" style={{ width: `${totalProgress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-4 hover:scale-[1.02] transition-transform"
          >
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} shrink-0`}>
              <stat.icon size={24} />
            </div>
            <div className="text-center sm:text-right">
              <div className="text-2xl font-bold">{toPersianNumbers(stat.value)}</div>
              <div className="text-sm font-medium opacity-70 mt-1">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Category Chart */}
        <div className="glass-panel p-6 rounded-3xl lg:col-span-2">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <LayoutGrid size={18} className="text-indigo-500" />
            پراکندگی دسته‌بندی‌ها
          </h3>
          <div className="h-[250px] w-full" dir="ltr">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fill: '#888888', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#888888', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', background: 'var(--tw-colors-slate-900)', color: '#fff' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center opacity-50">داده‌ای برای نمایش وجود ندارد</div>
            )}
          </div>
        </div>

        {/* Priority Chart */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Activity size={18} className="text-indigo-500" />
            وضعیت اولویت‌ها
          </h3>
          <div className="flex-1 min-h-[200px]" dir="ltr">
            {priorityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', background: 'var(--tw-colors-slate-900)', color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center opacity-50">داده‌ای برای نمایش وجود ندارد</div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Ideas */}
      <div className="glass-panel p-6 rounded-3xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Clock size={18} className="text-indigo-500" />
            آخرین ایده‌های ثبت شده
          </h3>
          <button 
            onClick={() => onNavigate('timeline')}
            className="text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
          >
            مشاهده همه <ArrowUpRight size={14} />
          </button>
        </div>

        {recentIdeas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentIdeas.map(idea => {
              const categoryLabel = CATEGORIES.find(c => c.id === idea.category)?.label || idea.category;
              const statusDef = STATUSES.find(s => s.id === idea.status);
              
              return (
                <div key={idea.id} className="bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 hover:border-indigo-300 dark:hover:border-indigo-700/50 transition-colors flex flex-col">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h4 className="font-bold line-clamp-1">{idea.title}</h4>
                    {statusDef && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${statusDef.color}`}>
                        {statusDef.label}
                      </span>
                    )}
                  </div>
                  <p className="text-sm opacity-70 line-clamp-2 mb-4 flex-1">
                    {idea.description}
                  </p>
                  <div className="flex items-center justify-between text-xs mt-auto pt-3 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-indigo-600 dark:text-indigo-400 font-medium">{categoryLabel}</span>
                    <span className="opacity-50">{formatPersianDate(idea.createdAt)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 opacity-60">
            هنوز هیچ ایده‌ای ثبت نکرده‌اید. <br/>
            <button onClick={() => onNavigate('add')} className="text-indigo-500 mt-2 font-medium hover:underline">همین حالا اولین ایده خود را ثبت کنید</button>
          </div>
        )}
      </div>

    </div>
  );
}
