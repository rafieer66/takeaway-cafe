"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Check, RefreshCw, Coffee, Clock } from 'lucide-react';

export default function AdminPage() {
  const [orders, setOrders] = useState<any[]>([]);

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*').neq('status', 'delivered').order('created_at', { ascending: false });
    setOrders(data || []);
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const makeReady = async (id: number) => {
    const { error } = await supabase.from('orders').update({ status: 'ready' }).eq('id', id);
    if (!error) fetchOrders();
  };

  const deliver = async (id: number) => {
    await supabase.from('orders').update({ status: 'delivered' }).eq('id', id);
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 text-right" dir="rtl">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-black italic">پنل باریستا</h1>
        <button onClick={fetchOrders} className="p-3 bg-gray-800 rounded-full"><RefreshCw size={24} /></button>
      </div>

      <div className="grid gap-4">
        {orders.map((order) => (
          <div key={order.id} className={`p-6 rounded-[35px] border-2 flex justify-between items-center ${order.status === 'ready' ? 'border-green-500 bg-green-950/30' : 'border-gray-800 bg-gray-800/40'}`}>
            <div className="text-right">
              <h3 className="text-lg font-bold">{order.product_name}</h3>
              <p className="text-gray-500 text-[10px] mt-1">{order.phone_number}</p>
            </div>
            <button 
              onClick={() => order.status === 'ready' ? deliver(order.id) : makeReady(order.id)}
              className={`px-6 py-3 rounded-2xl font-black text-sm transition-all ${order.status === 'ready' ? 'bg-blue-600' : 'bg-green-600'}`}
            >
              {order.status === 'ready' ? 'تحویل شد' : 'آماده شد'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}