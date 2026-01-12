import { Lock } from 'lucide-react';

interface OrderSummaryProps {
  subtotal?: number;
}

export default function OrderSummary({ subtotal = 295.00 }: OrderSummaryProps) {
  // Mock data for now as state is not lifted
  
  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 sticky top-8">
      <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-6">Order Summary</h2>
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">Subtotal</span>
          <span className="text-[#0d141b] dark:text-white text-base font-bold">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">Shipping</span>
          <span className="text-[#4c739a] dark:text-slate-400 text-sm italic">Calculated at next step</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">Tax</span>
          <span className="text-[#4c739a] dark:text-slate-400 text-sm italic">Calculated at next step</span>
        </div>
      </div>
      <div className="border-t border-[#e7edf3] dark:border-slate-700 pt-4 mb-6">
        <div className="flex justify-between items-end">
          <span className="text-[#0d141b] dark:text-white text-lg font-bold">Total</span>
          <span className="text-[#0d141b] dark:text-white text-2xl font-black tracking-tight">${subtotal.toFixed(2)}</span>
        </div>
      </div>
      {/* Promo Code */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase text-[#4c739a] dark:text-slate-400 mb-2">Promo Code</label>
        <div className="flex gap-2">
          <input 
            className="flex-1 rounded-lg border border-[#e7edf3] dark:border-slate-600 bg-[#f6f7f8] dark:bg-slate-800 text-[#0d141b] dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#137fec]/20 focus:border-[#137fec]" 
            placeholder="Enter code" 
            type="text"
          />
          <button className="bg-[#e7edf3] dark:bg-slate-700 text-[#0d141b] dark:text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Apply</button>
        </div>
      </div>
      <button className="w-full bg-[#137fec] hover:bg-blue-600 text-white rounded-lg py-4 text-base font-bold shadow-lg shadow-[#137fec]/20 transition-all active:scale-[0.98]">
        Proceed to Checkout
      </button>
      <div className="mt-6 flex items-center justify-center gap-2 text-[#4c739a] dark:text-slate-400">
        <Lock className="size-4" />
        <span className="text-xs font-medium">Secure Checkout</span>
      </div>
    </div>
  );
}
