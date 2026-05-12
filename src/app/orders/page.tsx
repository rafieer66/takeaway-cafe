"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ShoppingBag, Clock, ChevronRight, ArrowRight, Coffee } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    async function fetchOrders() {
      // دریافت تمام سفارش‌ها از دیتابیس
      const { data } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) setOrders(data);
    }
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6 pb-24" dir="rtl">
      {/* هدر */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => window.location.href = '/menu'} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
          <ArrowRight size={20} />
        </button>
        <h1 className="text-2xl font-black text-gray-900">سفارش‌های من</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
            <ShoppingBag size={32} />
          </div>
          <p className="text-gray-500 font-bold">هنوز سفارشی ثبت نکردی!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-5 rounded-[30px] shadow-sm border border-gray-50 flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                  <Coffee size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{order.product_name}</h3>
                  <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                    <Clock size={12} />
                    <span>{new Date(order.created_at).toLocaleDateString('fa-IR')}</span>
                  </div>
                </div>
              </div>
              <div className="text-left">
                <div className="text-green-600 font-black text-sm mb-1">{order.price.toLocaleString()} تومان</div>
                <div className="bg-green-50 text-green-700 text-[10px] px-2 py-1 rounded-lg font-bold">پرداخت شده</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}