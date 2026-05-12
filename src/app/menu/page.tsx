"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Coffee, Wallet, Plus, Loader2, User } from 'lucide-react';

export default function MenuPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function init() {
      // دریافت اطلاعات کاربر لاگین شده
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.href = '/login'; return; }
      
      // دریافت محصولات
      const { data: prod } = await supabase.from('products').select('*');
      setProducts(prod || []);
      
      // دریافت پروفایل دقیق کاربر
      const { data: prof, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (prof) {
        setProfile(prof);
      }
    }
    init();
  }, []);

  const orderNow = async (item: any) => {
    if (!profile || profile.wallet_balance < item.price) return alert("موجودی کافی نیست");
    setLoading(true);
    
    const { error } = await supabase.from('orders').insert([{
      user_id: profile.id,
      product_name: item.name,
      price: item.price,
      status: 'preparing',
      phone_number: profile.email
    }]);

    if (!error) {
      await supabase.from('profiles').update({ 
        wallet_balance: profile.wallet_balance - item.price 
      }).eq('id', profile.id);
      window.location.href = '/order-status';
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-right" dir="rtl">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-[30px] shadow-sm">
        <div className="flex gap-3 items-center">
          <div onClick={() => window.location.href = '/profile'} className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white cursor-pointer hover:bg-gray-700">
            <User size={20} />
          </div>
          <h1 className="font-black text-xl italic">TakeTime</h1>
        </div>
        
        {/* بخش نمایش موجودی - اصلاح شده */}
        <div onClick={() => window.location.href = '/charge'} className="bg-green-50 px-4 py-2 rounded-2xl border border-green-100 cursor-pointer">
          <span className="text-[10px] block text-green-600 font-bold text-center">موجودی (تومان)</span>
          <span className="font-black text-gray-900 block text-center">
            {profile ? profile.wallet_balance.toLocaleString() : "..."}
          </span>
        </div>
      </div>

      <div className="grid gap-4">
        {products.length > 0 ? products.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-[35px] flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500"><Coffee size={28} /></div>
              <div>
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-[10px] text-gray-400 font-bold">{item.price.toLocaleString()} تومان</p>
              </div>
            </div>
            <button onClick={() => orderNow(item)} disabled={loading} className="bg-gray-900 text-white w-12 h-12 rounded-[20px] flex items-center justify-center active:scale-90 transition-all">
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={24} />}
            </button>
          </div>
        )) : <p className="text-center text-gray-400 py-10">در حال بارگذاری منو...</p>}
      </div>
    </div>
  );
}