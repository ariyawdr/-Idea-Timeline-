import React, { useState, useEffect } from 'react';
import { auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged, 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';
import { LogIn, UserPlus, KeyRound, ArrowRight, Mail, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in", error);
      handleFirestoreError(error, OperationType.WRITE, 'auth');
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  const deleteAccount = async () => {
    if (!auth.currentUser) return;
    try {
      await auth.currentUser.delete();
    } catch (error) {
      console.error("Error deleting account", error);
      handleFirestoreError(error, OperationType.WRITE, 'auth');
      throw error;
    }
  };

  return { user, loading, signInWithGoogle, logOut, deleteAccount };
}

export function LoginScreen({ onSignIn }: { onSignIn: () => void }) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (mode === 'register') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else if (mode === 'forgot') {
        await sendPasswordResetEmail(auth, email);
        setMessage('لینک بازیابی رمز عبور به ایمیل شما ارسال شد.');
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
         setError('ایمیل یا رمز عبور اشتباه است.');
      } else if (err.code === 'auth/email-already-in-use') {
         setError('این ایمیل قبلاً ثبت شده است.');
      } else if (err.code === 'auth/weak-password') {
         setError('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      } else if (err.code === 'auth/invalid-email') {
         setError('فرمت ایمیل نامعتبر است.');
      } else {
         setError('خطایی رخ داد. لطفا دوباره تلاش کنید.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 py-8 bg-slate-50/50 dark:bg-slate-900/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-12 rounded-[2.5rem] max-w-md w-full shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-50px] left-[-50px] w-32 h-32 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg transform rotate-3">
          {mode === 'login' ? <LogIn size={36} className="text-white -rotate-3" /> : 
           mode === 'register' ? <UserPlus size={36} className="text-white -rotate-3" /> :
           <KeyRound size={36} className="text-white -rotate-3" />}
        </div>
        
        <h2 className="text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
          {mode === 'login' ? 'خوش آمدید!' : mode === 'register' ? 'عضویت در پلتفرم' : 'بازیابی رمز عبور'}
        </h2>
        
        <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed text-sm">
          {mode === 'login' ? 'برای ورود به داشبورد و مدیریت ایده‌ها، مشخصات خود را وارد کنید.' : 
           mode === 'register' ? 'با ثبت‌نام، ایده‌های خود را به صورت امن و ابری مدیریت کنید.' : 
           'ایمیل خود را وارد کنید تا لینک تغییر رمز عبور برای شما ارسال شود.'}
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}
        
        {message && (
          <div className="mb-6 p-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 rounded-xl text-sm font-medium">
            {message}
          </div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-4 mb-8 text-right">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 pr-1">ایمیل</label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                dir="ltr"
                className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-xl pl-4 pr-11 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-left placeholder:text-right"
                placeholder="ایمیل خود را وارد کنید"
              />
            </div>
          </div>
          
          {mode !== 'forgot' && (
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 pr-1">رمز عبور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  dir="ltr"
                  className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-xl pl-4 pr-11 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-left placeholder:text-right"
                  placeholder="رمز عبور خود را وارد کنید"
                />
              </div>
            </div>
          )}

          {mode === 'login' && (
            <div className="flex justify-start">
              <button 
                type="button" 
                onClick={() => { setMode('forgot'); setError(''); setMessage(''); }}
                className="text-xs text-indigo-500 hover:underline font-medium transition-all"
              >
                رمز عبور را فراموش کرده‌اید؟
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                {mode === 'login' ? 'ورود' : mode === 'register' ? 'ثبت نام' : 'ارسال لینک بازیابی'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="flex items-center gap-4 mb-8 opacity-60">
          <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>
          <span className="text-xs font-medium uppercase tracking-wider">یا</span>
          <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>
        </div>

        <button
          type="button"
          onClick={onSignIn}
          className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-800 dark:text-white px-6 py-3.5 rounded-xl font-medium transition-all shadow-sm hover:shadow"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          ورود با گوگل
        </button>
        
        <div className="mt-8 text-sm text-slate-500 dark:text-slate-400">
          {mode === 'login' ? (
            <p>
              حساب کاربری ندارید؟{' '}
              <button onClick={() => { setMode('register'); setError(''); setMessage(''); }} className="text-indigo-500 font-medium hover:underline">ثبت نام کنید</button>
            </p>
          ) : (
            <p>
              قبلاً ثبت نام کرده‌اید؟{' '}
              <button onClick={() => { setMode('login'); setError(''); setMessage(''); }} className="text-indigo-500 font-medium hover:underline">وارد شوید</button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
