"use client";
import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Mail, Lock, Loader2, Coffee, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert("ایمیل تایید ارسال شد! (پوشه Spam را چک کنید)");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.href = '/menu';
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 text-right" dir="rtl">
      <div className="mt-12 mb-12 flex flex-col items-center">
        <div className="w-20 h-20 bg-orange-500 rounded-[25px] flex items-center justify-center shadow-2xl shadow-orange-200 mb-6">
          <Coffee size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-black text-gray-900">خوش آمدید</h1>
        <p className="text-gray-400 mt-2 font-medium">وارد حساب کاربری TakeTime شوید</p>
      </div>

      <form onSubmit={handleAuth} className="space-y-4">
        <div className="relative">
          <Mail className="absolute right-4 top-4 text-gray-400" size={20} />
          <input 
            type="email" placeholder="ایمیل شما" required
            className="w-full bg-gray-50 border-none p-4 pr-12 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="relative">
          <Lock className="absolute right-4 top-4 text-gray-400" size={20} />
          <input 
            type="password" placeholder="رمز عبور" required
            className="w-full bg-gray-50 border-none p-4 pr-12 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          disabled={loading}
          className="w-full bg-gray-900 text-white p-5 rounded-[22px] font-black text-lg shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" /> : (isSignUp ? "ساخت حساب کاربری" : "ورود به برنامه")}
        </button>
      </form>

      <button 
        onClick={() => setIsSignUp(!isSignUp)}
        className="mt-6 text-gray-500 font-bold text-sm text-center"
      >
        {isSignUp ? "حساب دارید؟ وارد شوید" : "هنوز ثبت‌نام نکردید؟ ساخت حساب"}
      </button>
    </div>
  );
}