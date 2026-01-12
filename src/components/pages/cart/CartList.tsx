import { useState } from 'react';
import CartItem, { CartItemType } from './CartItem';

const INITIAL_ITEMS: CartItemType[] = [
  {
    id: 1,
    name: 'Minimalist Leather Backpack',
    variant: 'Black / Canvas',
    price: 120.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABEmo_8SK0hdj5fk_o1_8WdxSqY4QCx0OlXITWpuv4yQQ5u_LEMJ98O-afM90x94-jT2l7ycaBwRY3YzCqapTnMLoMLYupg43uI-EfyD6Khh4STd_Hox08emNQwtEdC3plB530w8VqJw7NFn1s1nQVmoeiMChiky8-zTq2IpT4M04xTTITstugDHi-aYOlVw0vgn4labJUu_YjfnQ8zh1CD5hOdsx1yMm4HtuL1vVx_xljDf_adPddDyt5r5W2QqjiVqkG5mEnL7w',
    alt: 'Minimalist Leather Backpack in black',
    quantity: 1
  },
  {
    id: 2,
    name: 'Ceramic Coffee Pour-over',
    variant: 'White / V60',
    price: 90.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1RbP5RGG4c5n9K9EMrSE75DM3CRSZ49K8PhUdeKNtQ8J90-Rq8AnuFHk5POmPjtRy50fo0RrMqaGrDuhLOaSY4OsXjdJAysSfs6ALhSphE3Vfah6d_k7OTWXb0KxpL1UWvNudcXOXOeCT06PVbaA4up1wH2oxEwAc-txCQrNS0D--zU_dIWRakWsE_pVzU1l_sWzCVeI-_t-krawdaJB0Dt_NYJKpIAMo8HYz0iv5gWciOksKrWia5r59bXn6g-NP9vURJt1195g',
    alt: 'Ceramic coffee pour over set',
    quantity: 2
  },
  {
    id: 3,
    name: 'Matte Black Desk Lamp',
    variant: 'Matte Black',
    price: 85.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyV6UVjq5Pnm9bgaF6pYfU_rv3NQlal2HUw43BcX87lfaOQzuYDGKX0xRDSRUYQ4G5qZrsPsvQpd6ruV9kgC0NeF2oD6qCjPVicBxfEB9t8rewZq-gpAZWwKMMUfR-LJxMCuCiVEzipfrn3PUXGom_WpD1ndE8BoaqXI-e_xQ2iOmfWtqAfetgV-l0QEA_0YTZqKyWEhyylZoAc8dov_o_W3GxjZs70G2bjLaYrfq6p3ly6vdEcyZS8tNk9aJGGepLOlthVJXAvpU',
    alt: 'Matte black desk lamp',
    quantity: 1
  }
];

export default function CartList() {
  const [items, setItems] = useState<CartItemType[]>(INITIAL_ITEMS);

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemove = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  if (items.length === 0) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 bg-white dark:bg-[#1e293b] rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-lg font-medium">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {items.map(item => (
        <CartItem 
          key={item.id} 
          item={item} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemove={handleRemove} 
        />
      ))}
    </div>
  );
}
