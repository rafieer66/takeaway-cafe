"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { User, History, Wallet, Coffee, ArrowRight, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const [data, setData] = useState<any>({ profile: null, orders: [] });

  useEffect(() => {
    async function fetchAll() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return window.location.href = '/login';

      const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      const { data: ords } = await supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
      
      setData({ profile: prof, orders: ords || [] });
    }
    fetchAll();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-right" dir="rtl">
      <div className="bg-gray-900 p-8 pt-16 rounded-b-[50px] shadow-2xl">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg"><User size={28} className="text-white" /></div>
            <div>
              <h1 className="text-white font-black text-lg">{data.profile?.email}</h1>
              <p className="text-gray-500 text-[10px]">مشتری وفادار TakeTime</p>
            </div>
          </div>
          <button onClick={() => window.location.href = '/menu'} className="bg-white/10 p-3 rounded-2xl text-white"><ArrowRight size={20} /></button>
        </div>

        <div className="bg-white p-6 rounded-[35px] flex justify-between items-center shadow-xl translate-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-50 p-3 rounded-2xl text-green-600"><Wallet /></div>
            <div>
              <p className="text-gray-400 text-[10px] font-bold">کیف پول</p>
              <p className="text-xl font-black text-gray-900">{data.profile?.wallet_balance?.toLocaleString()} <span className="text-[10px] font-normal">تومان</span></p>
            </div>
          </div>
          <button onClick={signOut} className="text-red-500 p-2"><LogOut size={20} /></button>
        </div>
      </div>

      <div className="px-6 mt-16 pb-10">
        <h2 className="font-black text-lg text-gray-800 mb-6 flex items-center gap-2"><History size={20} className="text-orange-500" /> سفارشات شما</h2>
        <div className="space-y-4">
          {data.orders.map((o: any) => (
            <div key={o.id} className="bg-white p-5 rounded-[30px] border border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${o.status === 'ready' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}><Coffee size={24} /></div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">{o.product_name}</h4>
                  <p className="text-[9px] font-bold text-gray-400 mt-1">{new Date(o.created_at).toLocaleDateString('fa-IR')}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-black ${o.status === 'ready' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                {o.status === 'ready' ? 'آماده تحویل' : 'در حال انتظار'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}