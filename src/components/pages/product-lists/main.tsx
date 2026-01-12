import { Link } from '@tanstack/react-router';
import { AtSign, BarChart3, Camera, ChevronDown, ChevronRight, RefreshCw, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import React from 'react';

const FILTERS = [
  {
    id: 'category',
    label: 'Category',
    options: ['Seating', 'Tables', 'Storage', 'Lighting']
  },
  {
    id: 'material',
    label: 'Material',
    options: ['Solid Wood', 'Metal', 'Fabric / Velvet', 'Glass']
  }
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Eames Molded Chair',
    description: 'Walnut / Black Steel',
    price: '$495.00',
    originalPrice: null,
    badge: 'New',
    badgeColor: 'bg-white/90 text-slate-900',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBydUlzucCxHQcnYww74XwSCASrhdj-Aqb8TiaPckak6Cmalj5pu-kqg0dfY07wXC-96yU3CjqfbZ9Dj2tDbqcXsJFam-rXe4DSbvCuNTcQSjvzQZwEOzYmZ9lxerfCg1QGljvTWtPLlyBEV98ac6a9fL7wj1X1pVsRkMLSvKWwijrHCugE6sItZ-D7v4LLBJadpXRfraSTio4rgFeewwq2YMR2PiXpGssnZa90xOTwHnLV7S6W2725mH8ZRHkfQNJadz1JYJQStNk',
    alt: 'Modern grey armchair on a white background'
  },
  {
    id: 2,
    name: 'Noguchi Table',
    description: 'Solid Ash / Glass',
    price: '$2,195.00',
    originalPrice: null,
    badge: null,
    badgeColor: null,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABm-jvV5zC8QPp9L6bYHByAl7EWPTezBgiaBm-24u05tyAlAEXIwrvc5Mqvd251BUtCQBfC4TuYvaW6c9RspsTY4bInxUagpL9s5AeGY2foEFL785Phv7lqEuU7_P-1NJRcbEGmWtbySVUjSIa64bk7Yl-YM6xYNkIDp7c3Hpoebqf--3oFS2pQLNBCxXzYwQHR-yVIF3RgDjytRhE3djIzVnz4umEKEPAdmKO7OqkiXaarMiop71fjpZP_xueKX3J4xs5G9jSR10',
    alt: 'Minimalist wooden coffee table with glass top'
  },
  {
    id: 3,
    name: 'Shell Chair',
    description: 'Oak / Fabric',
    price: '$340.00',
    originalPrice: '$425.00',
    badge: '-20%',
    badgeColor: 'bg-red-500 text-white',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVX1lkqvHGKN45tlnllqq6NYWlnb3MZhdC2l6_P0JhliqJmc5NYOH3Z6VAEbGvIp71BlN-qvZPXQI7iJxToj7nUrfwDgL0wYeC5iAqyjl9e7YX-y1uA2FqyKOqNftkgIfJcTMY-iwpya7iHglFQkPU1vXeenPqtvSbFtOPZYBt1EuXeif0BW1ROxidQol_7dqdp-ShJIPJzilbBUbQj7joUSpjkuO6p1WL7GAZKByUVnyh6szCrBRRgRpUb6h4p-rZbSwcJxxMx9I',
    alt: 'Modern white armchair with wooden legs'
  },
  {
    id: 4,
    name: 'Cloud Modular Sofa',
    description: 'Linen / Down',
    price: '$3,450.00',
    originalPrice: null,
    badge: null,
    badgeColor: null,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrQL-P4UKU9hdA7VLWboYywNd9t8DANGMWbGIj-ftbznS7GyODby3W134c6kQxg3uIo941rSnsc6AYbY7JhCUCs4X-eJIZWEDp8flee9_0Y9DgTvb-_2xcTBOhNPadEHnK_qMc96HnKXZGhat6swnQKiPdzfOjPOcvfzmOr8mczLqSX9sLCyDfF_aCZdV0kA2EBKO76-NdTgq9pZc0LHFip6-7tLElxleMTh6T3DHdCXMqj2vJ4rA-hPlpex1dvV3rzxjqbOlxaxo',
    alt: 'Contemporary white sofa against a dark wall'
  },
  {
    id: 5,
    name: 'Wishbone Chair',
    description: 'Beech / Paper Cord',
    price: '$655.00',
    originalPrice: null,
    badge: null,
    badgeColor: null,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc9t-UduBGaabtAx5dQ480bNufvmVaH1WM_bUHFdSt4krHGSZlBx63bTwbHr8pu1ts1Vksw7HwIMobpjr5Og8bx683GCJ025nzw1w-wMUgrnWBLBiZ-1PReCIQMTXnSKnLiHeiJdkh9Wd6M8X4RErHhF051evLqYTx0axuzi37gCgHPjOA36TwjgS0-kKuYqkzyp8yHBNBbASjLMGMPnMIkegiuUfoEapojOM4_IeDLtOWiTNJUhz1179ZstzCrDI1cEvFCFwHqS8',
    alt: 'Sleek wooden dining chair isolated on white'
  },
  {
    id: 6,
    name: 'Arc Floor Lamp',
    description: 'Carrara Marble / Steel',
    price: '$1,295.00',
    originalPrice: null,
    badge: null,
    badgeColor: null,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIQ9p2kEj-6lh6FZgAoVN2ohit1SpznM-xgoSRdn6CC2T1w6WHYn7rFVCjD8ZfVWHE8AIplvusT15993OivGoTxlwX8tbiTTw1qvs8VehzudEwXdHp-MMFmvKvvbYEsBGZQA5M_ycolZ-KZMK1RrT1BJ4ExiDovMfMC1kE3e3UN3Jw4HNNNALxwwVbUcmqkuptgCD__2Z9_NVr49DHeIcUomoSo8fJA7YO4CRQD4SQn1XF0mbQnvhZs0BHcMTx2vudnPx3eGimzYo',
    alt: 'Minimalist floor lamp in a living room setting'
  }
];

export default function ProductList() {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-white transition-colors duration-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        {/* Main Content */}
        <main className="layout-container flex h-full grow flex-col px-4 md:px-10 lg:px-20 py-8 max-w-[1440px] mx-auto w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
            <a className="hover:text-[#137fec]" href="#">Home</a>
            <ChevronRight className="size-4" />
            <a className="hover:text-[#137fec]" href="#">Furniture</a>
            <ChevronRight className="size-4" />
            <span className="text-slate-900 dark:text-white font-medium">Living Room</span>
          </div>

          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
            <div>
              <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] mb-2">Living Room Collection</h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg">Curated minimalist pieces for your sanctuary.</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-1/4 shrink-0 lg:sticky lg:top-24 h-fit">
              <div className="flex flex-col border-t border-slate-200 dark:border-slate-800 lg:border-t-0">
                {/* Filter Heading Mobile Only */}
                <div className="lg:hidden py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center cursor-pointer">
                  <span className="font-bold text-slate-900 dark:text-white">Filters</span>
                  <SlidersHorizontal />
                </div>
                
                {/* Accordions */}
                <div className="flex flex-col">
                  {/* Category & Material Filters (Mapped) */}
                  {FILTERS.map((filter) => (
                    <details key={filter.id} className="flex flex-col border-b border-slate-200 dark:border-slate-800 py-2 group" open>
                      <summary className="flex cursor-pointer items-center justify-between gap-6 py-3 list-none">
                        <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal">{filter.label}</p>
                        <ChevronDown className="text-slate-900 dark:text-white transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <div className="px-1 pb-4 flex flex-col gap-2">
                        {filter.options.map((option) => (
                          <label key={option} className="flex items-center gap-3 cursor-pointer group/item">
                            <input 
                              className="peer h-5 w-5 rounded border-slate-300 dark:border-slate-600 bg-transparent text-[#137fec] focus:ring-[#137fec] focus:ring-offset-0 checked:bg-[#137fec] checked:border-[#137fec] transition-all" 
                              type="checkbox"
                            />
                            <span className="text-slate-600 dark:text-slate-300 group-hover/item:text-[#137fec] transition-colors">{option}</span>
                          </label>
                        ))}
                      </div>
                    </details>
                  ))}

                  {/* Price Filter (Custom) */}
                  <details className="flex flex-col border-b border-slate-200 dark:border-slate-800 py-2 group">
                    <summary className="flex cursor-pointer items-center justify-between gap-6 py-3 list-none">
                      <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal">Price Range</p>
                      <ChevronDown className="text-slate-900 dark:text-white transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="px-1 pb-4 flex flex-col gap-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-full">
                          <label className="text-xs text-slate-500 mb-1 block">Min</label>
                          <input className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-2 focus:ring-[#137fec] focus:border-[#137fec]" placeholder="0" type="number"/>
                        </div>
                        <div className="relative w-full">
                          <label className="text-xs text-slate-500 mb-1 block">Max</label>
                          <input className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-2 focus:ring-[#137fec] focus:border-[#137fec]" placeholder="5000" type="number"/>
                        </div>
                      </div>
                      <label className="flex items-center gap-3 cursor-pointer group/item">
                        <input className="peer h-5 w-5 rounded border-slate-300 dark:border-slate-600 bg-transparent text-[#137fec] focus:ring-[#137fec] focus:ring-offset-0 checked:bg-[#137fec] checked:border-[#137fec] transition-all" type="checkbox"/>
                        <span className="text-slate-600 dark:text-slate-300 group-hover/item:text-[#137fec] transition-colors">On Sale</span>
                      </label>
                    </div>
                  </details>
                </div>
              </div>
            </aside>

            {/* Product Grid Area */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Sorting & Count */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Showing 124 products</p>
                {/* Sort Dropdown */}
                <div className="flex items-center gap-3">
                  <label className="text-slate-900 dark:text-white text-sm font-medium whitespace-nowrap" htmlFor="sort">Sort by:</label>
                  <div className="relative">
                    <select className="appearance-none cursor-pointer bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-[#137fec] focus:border-[#137fec] block w-48 p-2.5 pr-8" id="sort">
                      {SORT_OPTIONS.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                      <ChevronDown className="size-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
                {PRODUCTS.map((product) => (
                  <div key={product.id} className="group flex flex-col gap-3">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                      <img 
                        alt={product.name} 
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" 
                        data-alt={product.alt} 
                        src={product.image}
                      />
                      <button aria-label="Add to cart" className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-4 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg opacity-0 transition-all duration-300 hover:bg-[#137fec] hover:text-white group-hover:translate-y-0 group-hover:opacity-100">
                        <ShoppingBag className="size-5" />
                      </button>
                      {product.badge && (
                        <div className={`absolute top-4 left-4 rounded px-2 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-sm ${product.badgeColor}`}>
                          {product.badge}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <Link to={`/products/$slug`} params={{ slug: "test" }} className="text-base font-medium text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">{product.name}</Link>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{product.description}</p>
                      {product.originalPrice ? (
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-base font-semibold text-slate-900 dark:text-white">{product.price}</p>
                          <p className="text-sm font-normal text-slate-400 line-through">{product.originalPrice}</p>
                        </div>
                      ) : (
                        <p className="text-base font-semibold text-slate-900 dark:text-white mt-1">{product.price}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="flex justify-center mt-12 mb-8">
                <button className="flex items-center justify-center gap-2 rounded-lg bg-[#137fec]/10 hover:bg-[#137fec]/20 text-[#137fec] font-bold py-3 px-8 transition-colors">
                  <RefreshCw className="size-5" />
                  Load More
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center bg-white dark:bg-slate-900">
          <div className="flex justify-center gap-6 mb-4 text-slate-400">
            <BarChart3 className="cursor-pointer hover:text-[#137fec]" />
            <Camera className="cursor-pointer hover:text-[#137fec]" />
            <AtSign className="cursor-pointer hover:text-[#137fec]" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">© 2024 Modern Living. Designed for minimalists.</p>
        </footer>
      </div>
    </div>
  );
}
