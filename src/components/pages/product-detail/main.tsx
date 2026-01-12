import { ChevronDown, Star, StarHalf } from 'lucide-react';
import ImageGallery from './ImageGallery';
import ProductPurchaseForm from './ProductPurchaseForm';

const IMAGES = [
  {
    id: 1,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHdER6nHrQ_yU8ip_PLLTIP5M2eqglDVWVJQTv4bz0qCZQ93rE9gl6COWc-oITkn5ca5dq9izabX0N3A-3jXESsjmXF9-fHaa7kBQ8Cok8lAeLbbdSbx8kq7re-zo20mx1i9QwyzdI7666FOqgrXfV25WA3H_Aq2_4_FQfQsQy3YcCyJFs4xpySHi8RFhB-4W_oLGUJI7qZKvnAQeNaHfH7XPq_KIgu3qkAY2wBVoOWgnPKcVQ9bzKrmuBPVGEmqx_GOQsFoerzHk',
    alt: 'Minimalist matte black desk lamp on a wooden desk'
  },
  {
    id: 2,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCof3wQwRljnW19Dn7qxAampOcDjyNkDB7pVTkCH67RxTz35yTnOKOFUU5QXlHJOt427bvBS5iycXmeqysWgxPV_Gw90fzBIjmX_2STiHv1k0iEJsM6gipb_rBCu8r05U6fi1CkcznPCogVzxuHpxpjv43NaIGrP0_nH5AxT5IpfusBgR7nV3DtPg5ApNM6fkI2C7LfmxFmf2kFteIlgj0M0RFwR_pCN-5b-trOlMcqxTdBc1_UpTyeHJd4ZQgLIh1aFwc-fAEFW4',
    alt: 'Close up of lamp head angle adjustment'
  },
  {
    id: 3,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1C628tW5Hc5ZWYjG_fY8Y6UuIJgFs60TWINTmbPoR-nxh0kYgPKEkiRC5qZeLaWqgtEgfsiKV1VEGNY5XYa8QnNGzGgpMxtIKD7uGzWdjxklYOCNdCTgTtRn4OwG2zEbysCYbbw_1ZpCFpYuKfv-pvQFZDgG6jXNR46s1DkzNBVxmkB2QdMe8khiNF2Au7UU9YvqapejoOyZ5BT4iCG9eKozl5QBmbMCMY249hjl_GChuqWRFpRscrbly6K5eawJ4QiCA7VlD6sQ',
    alt: 'Lamp illuminated in a dark room context'
  },
  {
    id: 4,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGhnZEG1wgfKmVOrYpQTuQR1LAsGyNxSDmHiP6Y2uSZaSxSBYf1NgB80Wb6TaNHlk-aiuQsYGXFZ4az65kTQcpE48DRlkrHDZUJMEfg29zmLiwm_j37OddueyK0sv27n4xN5_11DAGQJT2bb_5PDQgm0DKIZrFAc1soW08Beovjbui0leIlZmDAunYprwnp10A420sVW6rhBHMtjp3O-FCV9Uu1majCsvS4GtCINvlSrjPwtc-pX7S9MrXdQQAfWeWcGloiqzGDmY',
    alt: 'Detail shot of the base and switch mechanism'
  },
  {
    id: 5,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUGIKRhzeVDZtF3fag8asHHjFjZCNYu2WDgjR_mLJrUT5zARdImQ_7sCHaKLs3BzvJs2EYEgT7IldqTBgvZLyy3evXeJ8Bv03X1V2B1viShUSFqiHUnGDuBkIbKWJL5R23d3UsuRiwZSIWPKa_hf9tmkWBikflErU9prMYSnuHIftwqtqow5FREksGS4eHPV2sWR_Zb6XGg-JJ-OxPpw9m31seAjZJAJfdnuAdl6WcFbQVD2JIcrDiPDzSqwXUbNAgCeisEfDZCiE',
    alt: 'Lifestyle shot of lamp on a modern desk'
  }
];

const COLORS = [
  { name: 'Matte Black', class: 'bg-[#171717]' },
  { name: 'White', class: 'bg-[#f5f5f5]' },
  { name: 'Brushed Brass', class: 'bg-[#D4AF37]' }
];

const ACCORDION_ITEMS = [
  {
    title: 'Features',
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Precision-machined aluminum alloy body</li>
        <li>Touch-sensitive brightness control (10% - 100%)</li>
        <li>Color temperature adjustment (2700K - 6500K)</li>
        <li>USB-C charging port built into the base</li>
      </ul>
    )
  },
  {
    title: 'Dimensions',
    content: (
      <>
        <p>Height: 45 cm (fully extended)</p>
        <p>Base Diameter: 15 cm</p>
        <p>Cord Length: 1.8 m</p>
        <p>Weight: 1.2 kg</p>
      </>
    )
  },
  {
    title: 'Shipping & Returns',
    content: (
      <>
        <p>Free standard shipping on orders over $50.</p>
        <p className="mt-2">30-day return policy. If you're not completely satisfied with your purchase, return it in its original condition for a full refund.</p>
      </>
    )
  }
];

const RELATED_PRODUCTS = [
  {
    id: 1,
    name: 'Floor Arc',
    details: 'Soft White',
    price: '$189',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4SbsFjrrbLae8UtdLYgGXPp9PH-PyFPgBBenovFOKZNiiLUByWNT5y6bIvHDwqYDC4QBmyjy5e_1yUFwnfAHXDDk2PBRyfN9pB0PEm2dn3_lDlVJyun_5VDRI92NBxdJ3eBOs2F3lCgHjvu57qVAyKuUnvBFljNSag84TaH-yZb1heA7vD_IkRilMvVWthoNihfMPxtiYqXYsxxeOlackfHf2qzxX9pzB8EDIntQhyWkuJ_8WVRFblGMm3jhwtTmBZ_TQfcvV_RI',
    alt: 'Modern geometric floor lamp'
  },
  {
    id: 2,
    name: 'Wall Sconce',
    details: 'Brass Finish',
    price: '$89',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkoxvtD3obZI95UeI3d9fov4wXsXtlzmwmRlL_qTktnGPkeoGk4hWKyKzPiEMBSLc6xW-dHRJqbgnMdaze3VMt7lYswgxSYPt617owFXNdGASTFexNcvyL_WTEjWXuuVGkl668bPEu55mXMMKA5vv5ciYVtLTgP7-l18W-4JrJ_p4cjbSAHWASrXqbWZk0TNSMeTXW6yWpM7_p8l7eHYlxpzunQYJ1pFOOH-kqozUZRDGwF8GZ8knZBQ2vR_QkOMy5YKOEQLz4jY',
    alt: 'Minimalist wall sconce lighting'
  },
  {
    id: 3,
    name: 'Pendant B1',
    details: 'Matte Black',
    price: '$145',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOMHithnyA2kqvQ3WQzFRQZKZU9Fq6H5iM0aLQO5NILHgLwMZH3LcDslU8OOi-Tvmm7lpRNH7J_WjOnT67liOfJ6PZXlOaoEaAFhPG7b_JcVpeHU3fYHNaZ8vbvh_J2xUWuIbg_I173iCdf-MwTrxau7uoL6NerAF3oY942TIDkU9phxuxcmXrH_ypGO5F1Az1zwonJ1ZKYvUTmcxdfu7Q9yt1C_L-Rqk15Un0g7bShKy4A7-IB3ZWDNZ1QF-7nY_E0tWW2715Fh0',
    alt: 'Industrial style hanging pendant light'
  },
  {
    id: 4,
    name: 'Smart Bulb',
    details: 'RGB Color',
    price: '$35',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM6MievaabFkUVhSUZYzS3UNDpKSF4mjezpPfcHXjjnFQ0sgpTdJmLFRIcyqsA2m_exnMJPXaZeTTW0tueYLSGQkVVqmzms2fMlxm_7uWWg7wDW7ELi7cMKvH38M7FR8lrAQdMej6YYiXtNoqtMXlYzm8vSrkSipZ9FROSmhcSkhjx3eJcPDIDIRVKXLHhXHqKOuSeJwOWYWkCL1Ys7i3_tWRPDgcq8BK4WKdlQbM4YAZOmhjDiouAkz6sik0NSOxPn38QuGtUL_o',
    alt: 'Smart LED light bulb on a table'
  }
];

export default function ProductDetail() {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-white antialiased transition-colors duration-200">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center text-sm text-slate-500 dark:text-slate-400">
          <a className="hover:text-[#137fec] transition-colors" href="#">Home</a>
          <span className="mx-2 text-slate-300">/</span>
          <a className="hover:text-[#137fec] transition-colors" href="#">Lighting</a>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 dark:text-white font-medium">Desk Lamps</span>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          {/* Left Column: Image Gallery */}
          <div className="flex flex-col gap-4">
            <ImageGallery images={IMAGES} />
          </div>

          {/* Right Column: Product Info */}
          <div className="mt-10 px-0 sm:mt-16 lg:mt-0 lg:px-0">
            <div className="sticky top-24">
              {/* Title & Rating */}
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Minimalist Series 4</h1>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center gap-0.5 text-[#137fec]">
                    <Star className="size-5 fill-current" />
                    <Star className="size-5 fill-current" />
                    <Star className="size-5 fill-current" />
                    <Star className="size-5 fill-current" />
                    <StarHalf className="size-5" />
                  </div>
                  <a className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white underline decoration-slate-300 underline-offset-4" href="#reviews">124 Reviews</a>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="text-2xl font-medium text-slate-900 dark:text-white">$129.00</p>
              </div>

              {/* Description */}
              <div className="mb-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Elevate your workspace with the Series 4 Desk Lamp. Featuring adjustable articulation and a soft-touch matte finish, it blends seamless functionality with modern design. The 8W LED warm light reduces eye strain during late-night sessions.
                </p>
              </div>

              <ProductPurchaseForm colors={COLORS} />

              {/* Accordions */}
              <div className="divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {ACCORDION_ITEMS.map((item, index) => (
                  <details key={item.title} className="group py-4" open={index === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-slate-900 dark:text-white">
                      <span>{item.title}</span>
                      <span className="transition group-open:rotate-180">
                        <ChevronDown className="size-5" />
                      </span>
                    </summary>
                    <div className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.content}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Products Section */}
        <section className="mt-24 border-t border-slate-200 pt-16 dark:border-slate-800">
          <h2 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white">You might also like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PRODUCTS.map((product) => (
              <div key={product.id} className="group relative">
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <div 
                    className="h-full w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300" 
                    data-alt={product.alt} 
                    style={{ backgroundImage: `url("${product.image}")` }}
                  ></div>
                </div>
                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 dark:text-white">
                      <a href="#"><span aria-hidden="true" className="absolute inset-0"></span>{product.name}</a>
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{product.details}</p>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
