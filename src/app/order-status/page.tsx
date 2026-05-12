"use client";
import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { CheckCircle2, ArrowRight, Brain, Timer, Coffee, BellRing } from 'lucide-react';

export default function OrderStatusPage() {
  const [order, setOrder] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(300);
  const [showPopup, setShowPopup] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    async function getLatestOrder() {
      const { data } = await supabase.from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      
      if (data) {
        setOrder(data);
        const diff = Math.floor((new Date().getTime() - new Date(data.created_at).getTime()) / 1000);
        setTimeLeft(Math.max(0, 300 - diff));

        // گوش دادن به تغییرات لحظه‌ای
        const channel = supabase.channel(`order-${data.id}`)
          .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders', filter: `id=eq.${data.id}` }, 
          (payload) => {
            if (payload.new.status === 'ready') {
              playOrderReady();
            }
            setOrder(payload.new);
          })
          .subscribe();

        return () => { supabase.removeChannel(channel); };
      }
    }

    getLatestOrder();
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const playOrderReady = () => {
    setShowPopup(true); // نمایش پاپ‌آپ روی صفحه
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log("پخش خودکار مسدود شد. نیاز به تعامل کاربر.");
      });
    }
  };

  if (!order) return <div className="min-h-screen flex items-center justify-center font-bold">در حال بارگذاری...</div>;

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col overflow-hidden" dir="rtl">
      {/* فایل صوتی با صدای واضح‌تر */}
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" preload="auto" />

      {/* پاپ‌آپ اعلان روی صفحه */}
      {showPopup && (
        <div className="fixed top-10 left-6 right-6 z-50 bg-green-600 text-white p-6 rounded-[30px] shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-10 duration-500">
          <div className="bg-white/20 p-3 rounded-2xl"><BellRing className="animate-ring" /></div>
          <div>
            <h4 className="font-black">نوشیدنی آماده است!</h4>
            <p className="text-xs opacity-90">لطفاً برای دریافت به پیشخوان مراجعه کنید.</p>
          </div>
          <button onClick={() => setShowPopup(false)} className="mr-auto text-sm font-bold opacity-70">بستن</button>
        </div>
      )}

      <div className="flex justify-between items-center mb-10">
        <button onClick={() => window.location.href = '/menu'} className="p-2 bg-gray-50 rounded-full active:scale-90"><ArrowRight size={24} /></button>
        <h1 className="font-black text-xl text-gray-900">وضعیت سفارش</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {/* تایمر دایره‌ای */}
        <div className="relative w-64 h-64 mb-10 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="128" cy="128" r="115" stroke="#F3F4F6" strokeWidth="10" fill="transparent" />
            {order.status !== 'ready' && (
              <circle cx="128" cy="128" r="115" stroke="#16A34A" strokeWidth="12" fill="transparent" 
                strokeDasharray={722} strokeDashoffset={722 - (722 * (300 - timeLeft)) / 300} className="transition-all duration-1000 ease-linear" strokeLinecap="round" />
            )}
          </svg>
          
          {order.status === 'ready' ? (
            <div className="flex flex-col items-center animate-bounce">
              <CheckCircle2 size={100} className="text-green-600" />
            </div>
          ) : (
            <div className="z-10">
              <span className="block text-5xl font-black text-gray-900 tabular-nums">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter">زمان حدودی انتظار</span>
            </div>
          )}
        </div>

        <div className={`px-10 py-6 rounded-[40px] border shadow-xl transition-all duration-700 ${
          order.status === 'ready' ? 'bg-green-600 text-white border-green-700' : 'bg-orange-50 text-orange-700 border-orange-100'
        }`}>
          <div className="flex items-center gap-3">
            {order.status === 'ready' ? <Coffee size={28} /> : <div className="animate-spin"><Timer size={24} /></div>}
            <span className="font-black text-lg">{order.status === 'ready' ? "نوشیدنی شما آماده است!" : "درحال آماده‌سازی..."}</span>
          </div>
        </div>
      </div>

      {/* بخش تفکر */}
      <div className="bg-gray-50 p-6 rounded-[35px] mb-8 border border-gray-100 flex items-start gap-4">
        <div className="bg-blue-100 p-2 rounded-2xl text-blue-600"><Brain size={20} /></div>
        <div>
          <h4 className="font-bold text-sm text-gray-800">ایستگاه ذهن‌آگاهی</h4>
          <p className="text-gray-500 text-[10px] mt-1 leading-relaxed">
            «در طول انتظار، به سه صدایی که در محیط کافه می‌شنوید دقت کنید. این تمرین به شفافیت ذهنی شما کمک می‌کند.»
          </p>
        </div>
      </div>
    </div>
  );
}