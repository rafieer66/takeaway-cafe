"use client";
import React from 'react';
import { Coffee, ArrowLeft, Clock, Zap, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-right" dir="rtl">
      {/* بخش قهرمانی (Hero Section) */}
      <div className="relative px-6 pt-20 pb-12 overflow-hidden">
        {/* المان‌های تزئینی پس‌زمینه */}
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-xs font-bold mb-6">
            <Zap size={14} />
            <span>سریع‌ترین راه برای رسیدن به قهوه</span>
          </div>
          
          <h1 className="text-5xl font-black text-gray-900 leading-[1.2] mb-6">
            وقتت رو <span className="text-green-600">نـخر</span>، <br />
            ذخیره‌اش کن!
          </h1>
          
          <p className="text-gray-500 text-lg mb-10 leading-relaxed max-w-sm">
            با TakeTime، قهوه‌ات رو قبل از رسیدن به کافه سفارش بده و بدون ایستادن در صف، تحویل بگیر.
          </p>

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => window.location.href = '/login'}
              className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-bold text-xl shadow-xl shadow-gray-200 flex justify-center items-center gap-2 active:scale-95 transition-all"
            >
              شروع تجربه قهوه
              <ArrowLeft size={20} />
            </button>
            
            <button 
              onClick={() => window.location.href = '/menu'}
              className="w-full py-5 bg-white text-gray-900 border-2 border-gray-100 rounded-[24px] font-bold text-lg active:scale-95 transition-all"
            >
              مشاهده منو
            </button>
          </div>
        </div>
      </div>

      {/* بخش ویژگی‌ها (Features) */}
      <div className="px-6 py-12 grid grid-cols-2 gap-4">
        <div className="bg-[#F8F9FA] p-6 rounded-[32px]">
          <div className="text-green-600 mb-4 bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">
            <Clock size={24} />
          </div>
          <h3 className="font-bold text-gray-800 mb-1">صفر دقیقه صف</h3>
          <p className="text-gray-400 text-xs">زمان شما ارزشمندترین دارایی شماست.</p>
        </div>

        <div className="bg-[#F8F9FA] p-6 rounded-[32px]">
          <div className="text-blue-600 mb-4 bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-bold text-gray-800 mb-1">پرداخت امن</h3>
          <p className="text-gray-400 text-xs">شارژ سریع و آسان با کیف پول اختصاصی.</p>
        </div>
      </div>

      {/* فوتر کوچک */}
      <footer className="py-10 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-300 font-black italic text-xl">
          <Coffee size={24} />
          <span>TAKETIME</span>
        </div>
      </footer>
    </div>
  );
}