import { Minus, Plus, Trash2 } from 'lucide-react';

export interface CartItemType {
  id: number;
  name: string;
  variant: string;
  price: number;
  image: string;
  alt: string;
  quantity: number;
}

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-[#1e293b] p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
      <div className="shrink-0">
        <div 
          className="bg-center bg-no-repeat bg-cover rounded-lg size-24 sm:size-32 bg-slate-100" 
          role="img" 
          aria-label={item.alt}
          style={{ backgroundImage: `url("${item.image}")` }}
        ></div>
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-snug">{item.name}</h3>
            <p className="text-[#4c739a] dark:text-slate-400 text-sm font-medium mt-1">{item.variant}</p>
          </div>
          <p className="text-[#0d141b] dark:text-white text-lg font-bold text-right hidden sm:block">
            ${item.price.toFixed(2)}
          </p>
        </div>
        <div className="flex justify-between items-end mt-4 sm:mt-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-[#e7edf3] dark:border-slate-600 rounded-lg bg-[#f6f7f8] dark:bg-slate-800">
              <button 
                onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="size-8 flex items-center justify-center text-[#0d141b] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 rounded-l-lg transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <input 
                className="w-10 p-0 text-center bg-transparent border-none text-sm font-medium text-[#0d141b] dark:text-white focus:ring-0" 
                min="1" 
                type="number" 
                value={item.quantity}
                readOnly
              />
              <button 
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="size-8 flex items-center justify-center text-[#0d141b] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 rounded-r-lg transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button 
              onClick={() => onRemove(item.id)}
              className="flex items-center gap-1 text-[#4c739a] dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 text-sm font-medium transition-colors"
            >
              <Trash2 className="size-4" />
              <span className="underline decoration-1 underline-offset-2">Remove</span>
            </button>
          </div>
          <p className="text-[#0d141b] dark:text-white text-lg font-bold sm:hidden">
            ${item.price.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
