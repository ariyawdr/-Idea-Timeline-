import React from 'react';
import { motion } from 'motion/react';
import { Info, Phone, HelpCircle, FileText, Shield, LifeBuoy, Activity, History, Puzzle, Blocks, Key, Globe } from 'lucide-react';

const PageWrapper = ({ children, title, icon: Icon }: { children: React.ReactNode, title: string, icon: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
    transition={{ duration: 0.3 }}
    className="max-w-4xl mx-auto"
  >
    <div className="mb-8 flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
        <Icon size={24} />
      </div>
      <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
        {title}
      </h2>
    </div>
    <div className="glass-panel rounded-3xl p-6 sm:p-10 leading-relaxed text-slate-700 dark:text-slate-300 space-y-6">
      {children}
    </div>
  </motion.div>
);

export const AboutPage = () => (
  <PageWrapper title="درباره برنامه" icon={Info}>
    <p>
      پلتفرم «تایم‌لاین ایده‌ها» یک راهکار جامع برای ثبت، سازماندهی و پیگیری ایده‌های خلاقانه شماست. 
      ما معتقدیم هر ایده کوچکی می‌تواند شروع یک تغییر بزرگ باشد، اما اغلب ایده‌ها به دلیل عدم ثبت و پیگیری مناسب فراموش می‌شوند.
    </p>
    <p>
      هدف ما ایجاد محیطی متمرکز، زیبا و کاربردی است که در آن بتوانید ایده‌هایتان را دسته‌بندی کنید، برای آن‌ها اولویت تعیین نمایید و روند پیشرفتشان را پیگیری کنید. 
      با استفاده از فضای ابری امن (Firebase)، تضمین می‌کنیم که اطلاعات شما همواره در دسترس و محفوظ باقی بماند.
    </p>
  </PageWrapper>
);

export const ContactPage = () => (
  <PageWrapper title="تماس با ما" icon={Phone}>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">راه‌های ارتباطی</h3>
        <p className="flex items-center gap-3">
          <strong className="min-w-[100px]">ایمیل پشتیبانی:</strong>
          <a href="mailto:support@example.com" className="text-indigo-500 hover:underline" dir="ltr">support@example.com</a>
        </p>
        <p className="flex items-center gap-3">
          <strong className="min-w-[100px]">شماره تماس:</strong>
          <span dir="ltr" className="text-slate-600 dark:text-slate-400">۰۲۱ - ۱۲۳۴۵۶۷۸</span>
        </p>
        <p className="flex items-start gap-3">
          <strong className="min-w-[100px] mt-1">آدرس:</strong>
          <span className="text-slate-600 dark:text-slate-400">تهران، خیابان نوآوری، پارک công nghệ، پلاک ۱</span>
        </p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">ساعات کاری</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          تیم پشتیبانی ما از شنبه تا چهارشنبه، از ساعت ۹ صبح تا ۵ عصر آماده پاسخگویی به سوالات و مشکلات شما می‌باشد.
        </p>
      </div>
    </div>
  </PageWrapper>
);

export const FAQPage = () => (
  <PageWrapper title="سوالات متداول" icon={HelpCircle}>
    <div className="space-y-6">
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۱. این پلتفرم چیست و چه کاربردی دارد؟</h4>
        <p className="text-slate-600 dark:text-slate-400">تایم‌لاین ایده‌ها ابزاری برای مدیریت، پیگیری و دسته‌بندی ایده‌ها و وظایف شماست. با استفاده از این سیستم، هیچ ایده‌ای فراموش نخواهد شد.</p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۲. آیا اطلاعات من در این سیستم امن است؟</h4>
        <p className="text-slate-600 dark:text-slate-400">بله، تمامی اطلاعات شما در زیرساخت‌های امن ابری ذخیره شده و هیچ شخص دیگری جز خودتان به ایده‌هایتان دسترسی نخواهد داشت.</p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۳. آیا می‌توانم اطلاعاتم را خروجی بگیرم؟</h4>
        <p className="text-slate-600 dark:text-slate-400">بله، در بخش هدر سایت یک گزینه برای خروجی گرفتن (Export) تمامی داده‌ها در قالب فایل JSON تعبیه شده است.</p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۴. تفاوت اولویت‌ها در چیست؟</h4>
        <p className="text-slate-600 dark:text-slate-400">شما می‌توانید با دسته‌بندی ایده‌ها به اولویت‌های پایین، متوسط و بالا، روی مهم‌ترین وظایف خود تمرکز کنید. رنگ‌بندی متفاوت اولویت‌ها به شناخت سریع‌تر آن‌ها کمک می‌کند.</p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۵. آیا استفاده از این سرویس رایگان است؟</h4>
        <p className="text-slate-600 dark:text-slate-400">در حال حاضر استفاده از تمامی امکانات پایه سیستم کاملاً رایگان است و نیازی به پرداخت هزینه ندارید.</p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-2 text-indigo-600 dark:text-indigo-400">۶. افزونه‌ها چگونه کار می‌کنند؟</h4>
        <p className="text-slate-600 dark:text-slate-400">افزونه‌ها (مانند وردپرس، کروم و فایرفاکس) به شما این امکان را می‌دهند که ایده‌های خود را مستقیماً از وب‌سایت‌های دیگر یا مرورگر به پنل خود منتقل کنید. این بخش‌ها در حال توسعه هستند.</p>
      </div>
    </div>
  </PageWrapper>
);

export const ChangelogPage = () => (
  <PageWrapper title="تغییرات پروژه" icon={History}>
    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
      
      {/* Version 1.2.0 */}
      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-indigo-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
          <span className="text-xs font-bold">1.2</span>
        </div>
        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">نسخه ۱.۲.۰</span>
            <span className="text-xs text-slate-500 font-medium bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded" dir="ltr">2026-07-22 - 17:00</span>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <h5 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5"><Puzzle size={16} /> امکانات جدید در بخش ایده‌ها</h5>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1.5">
                <li>افزوده شدن بخش «برآورد هزینه اولیه» جهت ثبت هزینه‌های مالی ایده</li>
                <li>افزوده شدن بخش «مخاطب هدف» برای تعیین کاربران و بازار ایده</li>
                <li>فیلد جدید «تلاش مورد نیاز» جهت دسته‌بندی سطح سختی و زمان‌بری ایده</li>
                <li>فیلد جدید «میزان تاثیرگذاری» (Impact) برای اولویت‌بندی استراتژیک‌تر</li>
                <li>امکان ثبت «برچسب‌ها» (Tags) برای دسته‌بندی و جستجوی بهتر و منعطف‌تر</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5"><History size={16} /> بهبودها و رابط کاربری</h5>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1.5">
                <li>بهبود طراحی و دو‌ستونه شدن فرم ثبت و ویرایش ایده جهت استفاده بهتر از فضا</li>
                <li>نمایش جزئیات جدید به صورت یکپارچه و بهینه در کارت‌های ایده (Timeline)</li>
                <li>اضافه شدن ماژول تنظیمات پیشرفته در هدر به همراه پشتیبان‌گیری</li>
                <li>امکان حذف حساب کاربری با رعایت استانداردها</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Version 1.1.0 */}
      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
          <span className="text-xs font-bold">1.1</span>
        </div>
        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">نسخه ۱.۱.۰</span>
            <span className="text-xs text-slate-500 font-medium bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded" dir="ltr">2026-07-22 - 14:00</span>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <h5 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5"><Puzzle size={16} /> امکانات جدید</h5>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1.5">
                <li>اضافه شدن صفحه افزونه‌ها و یکپارچه‌سازی سیستم (API Key)</li>
                <li>اضافه شدن صفحه تاریخچه تغییرات پروژه و به‌روزرسانی‌ها</li>
                <li>تکمیل بخش سوالات متداول با جزئیات بیشتر</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5"><History size={16} /> بهبودها و رفع باگ</h5>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1.5">
                <li>حذف بخش‌های اضافی و بازطراحی فوتر برنامه</li>
                <li>تغییر مکان وضعیت سیستم و شبکه‌های اجتماعی برای دسترسی سریع‌تر</li>
                <li>بهبود تجربه کاربری (UX) و ساختار رابط کاربری فوتر</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Version 1.0.0 */}
      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
          <span className="text-xs font-bold">1.0</span>
        </div>
        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">نسخه ۱.۰.۰ (انتشار اولیه)</span>
            <span className="text-xs text-slate-500 font-medium bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded" dir="ltr">2026-07-15 - 08:30</span>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <h5 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5"><Puzzle size={16} /> امکانات اصلی</h5>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1.5">
                <li>ثبت‌نام و احراز هویت با ایمیل و حساب گوگل (Firebase Auth)</li>
                <li>داشبورد مدیریتی جامع و ارائه آمارهای پایه</li>
                <li>تایم‌لاین ایده‌ها با امکان مرتب‌سازی و اولویت‌بندی</li>
                <li>امکان برون‌بری و درون‌ریزی داده‌ها در قالب فایل JSON</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  </PageWrapper>
);

export const ExtensionsPage = () => (
  <PageWrapper title="افزونه‌ها و یکپارچه‌سازی" icon={Blocks}>
    <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
      ما در حال توسعه ابزارهایی هستیم تا بتوانید ایده‌های خود را از هر جایی که هستید سریعاً به تایم‌لاین خود اضافه کنید. این ابزارها مستقیماً با حساب کاربری شما متصل خواهند شد.
    </p>

    <div className="grid md:grid-cols-2 gap-6 mb-10">
      
      {/* WordPress Plugin */}
      <div className="relative p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden group">
        <div className="absolute top-4 left-4 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs px-2.5 py-1 rounded-full font-bold">
          در حال توسعه
        </div>
        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110">
          <Globe size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">افزونه وردپرس</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          با اتصال سایت وردپرسی خود از طریق API Key مستقیماً ایده‌ها را مشاهده، ثبت، حذف و ویرایش کنید و هر دو محیط را به صورت آنی همگام‌سازی (Sync) نمایید.
        </p>
      </div>

      {/* Browser Extensions */}
      <div className="relative p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden group">
        <div className="absolute top-4 left-4 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs px-2.5 py-1 rounded-full font-bold">
          در حال توسعه
        </div>
        <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110">
          <Puzzle size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">افزونه کروم و فایرفاکس</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          در حال وب‌گردی هستید؟ هر سایتی که می‌بینید یا متنی را که انتخاب می‌کنید با یک کلیک و افزودن توضیحات مستقیماً به تایم‌لاین خود انتقال دهید.
        </p>
      </div>
    </div>

    {/* API Key Section */}
    <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 relative overflow-hidden">
      <div className="absolute top-4 left-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 text-xs px-2.5 py-1 rounded-full font-bold">
        بزودی
      </div>
      <div className="flex items-center gap-3 mb-4">
        <Key size={20} className="text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">تولید کلید دسترسی (API Key)</h3>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-2xl leading-relaxed">
        برای اتصال تمامی افزونه‌ها به حساب کاربری خود، نیاز به این کلید دسترسی دارید. این بخش به زودی فعال خواهد شد و می‌توانید کلید اختصاصی خود را دریافت کنید.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 opacity-60 pointer-events-none">
        <input 
          type="text" 
          disabled 
          placeholder="کلید امنیتی شما در اینجا نمایش داده خواهد شد..." 
          className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm"
        />
        <button disabled className="bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-medium">
          ساخت کلید جدید
        </button>
      </div>
    </div>
  </PageWrapper>
);
