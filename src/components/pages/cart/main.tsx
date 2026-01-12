import { Link } from '@tanstack/react-router';
import CartList from './CartList';
import OrderSummary from './OrderSummary';

export default function Cart() {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-[#0d141b] dark:text-white antialiased transition-colors duration-200 min-h-screen">
      <main className="layout-container flex h-full grow flex-col max-w-[1200px] mx-auto px-4 md:px-10 py-8 w-full">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap gap-2 py-4">
          <Link to="/" className="text-[#4c739a] dark:text-slate-400 text-sm font-medium leading-normal hover:underline">Home</Link>
          <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium leading-normal">/</span>
          <span className="text-[#0d141b] dark:text-white text-sm font-medium leading-normal">Shopping Cart</span>
        </div>
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between gap-3 py-4 mb-4">
          <p className="text-[#0d141b] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Your Cart (3 Items)</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items List (Left Column) */}
          <div className="flex-1 flex flex-col gap-6">
            <CartList />
          </div>
          {/* Order Summary (Right Column) */}
          <div className="w-full lg:w-[380px] shrink-0">
            <OrderSummary />
          </div>
        </div>
      </main>
    </div>
  );
}
