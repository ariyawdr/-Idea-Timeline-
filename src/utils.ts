export function toPersianNumbers(num: number | string): string {
  if (num === null || num === undefined) return '';
  return new Intl.NumberFormat('fa-IR', { useGrouping: false }).format(Number(num));
}

export function formatPersianDate(timestamp: number): string {
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

export const CATEGORIES = [
  { id: 'tech', label: 'تکنولوژی' },
  { id: 'business', label: 'کسب‌و‌کار' },
  { id: 'design', label: 'طراحی' },
  { id: 'daily', label: 'روزمره' },
];

export const STATUSES = [
  { id: 'raw', label: 'ایده اولیه', color: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
  { id: 'review', label: 'در دست بررسی', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300' },
  { id: 'implemented', label: 'عملیاتی شده', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' },
];

export const PRIORITIES = [
  { id: 'low', label: 'پایین' },
  { id: 'medium', label: 'متوسط' },
  { id: 'high', label: 'بالا' },
];

export const EFFORTS = [
  { id: 'easy', label: 'آسان' },
  { id: 'medium', label: 'متوسط' },
  { id: 'hard', label: 'سخت' },
];

export const IMPACTS = [
  { id: 'low', label: 'کم' },
  { id: 'medium', label: 'متوسط' },
  { id: 'high', label: 'زیاد' },
];
