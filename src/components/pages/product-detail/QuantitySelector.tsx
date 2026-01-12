import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function QuantitySelector({ quantity, onIncrement, onDecrement }: QuantitySelectorProps) {
  return (
    <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-700">
      <button onClick={onDecrement} className="flex h-12 w-10 items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white rounded-l-lg transition-colors">
        <Minus className="size-4" />
      </button>
      <input className="h-full w-8 border-none bg-transparent p-0 text-center text-sm font-medium text-slate-900 focus:ring-0 dark:text-white" readOnly type="text" value={quantity} />
      <button onClick={onIncrement} className="flex h-12 w-10 items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white rounded-r-lg transition-colors">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
