import { ArrowRight, ChevronLeft, ChevronRight, CreditCard, LogOut, MapPin, ShoppingBag, User } from 'lucide-react';

const ORDERS = [
  {
    id: '#4023',
    date: 'Oct 24, 2023',
    total: '$120.00',
    status: 'Delivered',
    statusColor: 'emerald',
    action: 'View Details',
  },
  {
    id: '#4022',
    date: 'Oct 10, 2023',
    total: '$45.50',
    status: 'Processing',
    statusColor: 'blue',
    action: 'Track Order',
    isPulsing: true,
  },
  {
    id: '#4021',
    date: 'Sep 28, 2023',
    total: '$210.00',
    status: 'Shipped',
    statusColor: 'indigo',
    action: 'Track Order',
  },
  {
    id: '#4020',
    date: 'Sep 15, 2023',
    total: '$85.00',
    status: 'Delivered',
    statusColor: 'slate',
    action: 'View Details',
  },
  {
    id: '#4019',
    date: 'Aug 30, 2023',
    total: '$32.00',
    status: 'Cancelled',
    statusColor: 'rose',
    action: 'View Details',
  },
];

const SIDEBAR_LINKS = [
  { icon: ShoppingBag, label: 'Order History', href: '#', active: true },
  { icon: MapPin, label: 'Addresses', href: '#', active: false },
  { icon: CreditCard, label: 'Payment Methods', href: '#', active: false },
  { icon: User, label: 'Account Details', href: '#', active: false },
];

const renderStatusBadge = (status: string, color: string, isPulsing?: boolean) => {
  const colorMap: Record<string, string> = {
    emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
    rose: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400 border-rose-200 dark:border-rose-800',
  };

  const dotColorMap: Record<string, string> = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    indigo: 'bg-indigo-500',
    slate: 'bg-slate-400',
    rose: 'bg-rose-500',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${colorMap[color] || colorMap.slate}`}>
      <span className={`size-1.5 rounded-full ${dotColorMap[color] || dotColorMap.slate} ${isPulsing ? 'animate-pulse' : ''}`}></span>
      {status}
    </span>
  );
};

export default function Profile() {
  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="flex flex-col gap-6 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            {/* User Profile Summary */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div 
                className="size-12 rounded-full bg-cover bg-center shrink-0 ring-2 ring-slate-100 dark:ring-slate-700" 
                data-alt="Portrait of Alex Morgan" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBekz86laV9m1kNU3vBLGkIiroBg59T-OTNHSGQBhANI7lBxxxlrtxm2BMUxAId0HXPrTUXHFh-8DysbWGEi4PIQaB44FxcL8NhhhuPro0uOo9q4hcNb26PwJ_uD2Prl6Gb-iWpTdrI_bpPZRhGaHp_G9rSkFLYlmYyvvkqn6tjNur5V9x2Qft-Hd4bhTi7CfCJ8hX2L_CbNTCni2_bXWAl70gE0_1_cXbv-1_vWXjv51YlsnGVY7jVTKgYwLIJFGyY9oD13YMDjbw")' }}
              ></div>
              <div className="flex flex-col overflow-hidden">
                <h1 className="text-slate-900 dark:text-white text-base font-bold truncate">Alex Morgan</h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs truncate">alex.morgan@example.com</p>
              </div>
            </div>
            {/* Navigation Links */}
            <nav className="flex flex-col gap-1">
              {SIDEBAR_LINKS.map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                    item.active 
                      ? 'bg-[#137fec]/10 text-[#137fec]' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <item.icon className={`size-5 ${item.active ? 'text-[#137fec]' : ''}`} />
                  <span className="text-sm">{item.label}</span>
                </a>
              ))}
            </nav>
            <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 border border-slate-200 dark:border-slate-700 bg-transparent text-slate-600 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <LogOut className="size-5" />
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <div className="flex flex-col gap-6">
            {/* Header Section */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <h2 className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">Order History</h2>
                {/* Filter Dropdown for Mobile / Simple Text for Desktop */}
                <div className="hidden sm:block">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Showing all orders</span>
                </div>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
                Check the status of recent orders, manage returns, and download invoices.
              </p>
            </div>
            {/* Orders Table */}
            <div className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                      <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Order ID</th>
                      <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Date</th>
                      <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Total</th>
                      <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Status</th>
                      <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {ORDERS.map((order) => (
                      <tr key={order.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">{order.id}</td>
                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{order.date}</td>
                        <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">{order.total}</td>
                        <td className="px-6 py-4">
                          {renderStatusBadge(order.status, order.statusColor, order.isPulsing)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {order.action === 'View Details' ? (
                            <button className="text-[#137fec] hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm inline-flex items-center gap-1">
                              View Details
                              <ArrowRight className="size-4" />
                            </button>
                          ) : (
                            <button className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#137fec] text-white text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20">
                              {order.action}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50">
                <span className="text-sm text-slate-500 dark:text-slate-400">Page 1 of 4</span>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 text-slate-600 dark:text-slate-400 transition-colors" disabled>
                    <ChevronLeft className="size-4" />
                  </button>
                  <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
