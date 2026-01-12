import { Heart } from 'lucide-react';
import { useState } from 'react';
import ColorSelector from './ColorSelector';
import QuantitySelector from './QuantitySelector';

interface Color {
  name: string;
  class: string;
}

interface ProductPurchaseFormProps {
  colors: Color[];
}

export default function ProductPurchaseForm({ colors }: ProductPurchaseFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      {/* Options Selector */}
      <div className="mb-8 flex flex-col gap-6">
        {/* Color */}
        <ColorSelector colors={colors} selectedColor={selectedColor} onSelect={setSelectedColor} />
      </div>

      {/* Actions */}
      <div className="mb-8 flex gap-4">
        {/* Quantity */}
        <QuantitySelector quantity={quantity} onIncrement={incrementQuantity} onDecrement={decrementQuantity} />
        {/* Add to Cart */}
        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#137fec] px-8 py-3 text-base font-bold text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137fec] transition-colors">
          <span>Add to Cart</span>
        </button>
        {/* Wishlist */}
        <button className="flex items-center justify-center rounded-lg border border-slate-300 px-4 py-3 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 transition-colors">
          <Heart className="size-6" />
        </button>
      </div>
    </>
  );
}
