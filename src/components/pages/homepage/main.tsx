const CATEGORIES = [
  {
    title: 'Furniture',
    description: 'Tables, chairs, and storage',
    href: '#',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxEqvTLwXlCJw5bd9K83eoLufhGcsG_5FOQV_Zz1EprDqlqS2c9bnhch_QQsEKSkoHXZm3puMINAYnLB9W2PhU7vDJFb4g-58DzrgoINFVufqFQMZWBPzxjtMWt52BP_DbJ2IxE-qHbgC_ck6IcIBwGJypGbIqePmtIEtDn7KLpZk3fKzWHvh-BXXhDSJkR2w_e1vbkwhhr_rgUSdrQ11Nlhm4vwDu1aUWdLmkuHBpaSa9b_ytyPRsg4RaI_yJmTIoiUNDbrJfII4',
    alt: 'Minimalist wooden furniture set in a white room',
  },
  {
    title: 'Lighting',
    description: 'Lamps, pendants, and sconces',
    href: '#',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSxL4yeZyPdN9z2rrXa47ZXliGDuZSdEOZyK8_oe4JeCPCs6qXvadeqjz-87COfKrL28xQHEF3jJTxw0qxYzkXRLjx7flXMIlm0zC3sNU5EroZhIt8fCSjQUaWKwuaLcABE28aNru9JbUU326fOV4eGMgJxFq9BBfm36vzDadQeHp-A4ECgz8xHdkou6cQKQ8nLVydXnwaEaTr8wyNsplPoCPtGicijUuSyyK8cNrDbpWhjJmRIXQSVEmudTuW-jhv59zxPcht3pc',
    alt: 'Modern pendant lighting fixture hanging from ceiling',
  },
  {
    title: 'Accessories',
    description: 'Vases, textiles, and decor',
    href: '#',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ5lcWNrK97E3572UCSqczFW6MiUmT9mdyg88m8SEeVh_aLVYGgwPulOhwLFddwqEx-N8roE35IAbNR1kOMcdYoP7wlUZfPhMSXXIBPtuV_Ug8ewbvmcchwxgrGkixKZrbaCMdeYCibAsmil6G1iaLqLi3CanvXMoCx_-TyH-SbzPkxFAGraqRwq5K6mCyY-7g-dZ95yw1a0XOSojCOlNjsVFH1aioOFZj4B-nDeBBEU7wphmrKayM5KPQdAWjc7aWpTyEvleDbjM',
    alt: 'Ceramic vases and minimalist home accessories on a shelf',
  },
]

const PRODUCTS = [
  {
    name: 'Lounge Chair',
    price: '$350',
    category: 'Living Room',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWsCwO6RmC-aPCqgUa7tYh30EoRIFbI2RfnmbIKDMZ0R5uXwG2vn4-LnAFC9_y9BJQAg2VCeh2yvhhglqrdj4uNESg30Bst1vDWxyzKH2QDJ_KURTbOZ2VOLLc0puvPvOIMhhTEpPPnud3gHr_ZSGySCrXck1Q1OikzwO7TUsh-pZHPxW31WhYw3vWGXHN3rOWieJFV5p2zK3KUbe32UXxxkm33raZWRQbbLgHo3_YeRXaVBFupQRlaKD0D0MOlxBa3vhNPhBE0dY',
    alt: 'Sleek black lounge chair side view',
  },
  {
    name: 'Task Lamp',
    price: '$89',
    category: 'Lighting',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5IDbMbIsV6u7LqEGCWuFcTFn0-82cE3E-PkVj2zWXVaXjqANLRlEmF-xjfxPQYGyezt9bNPGoPH6oKTPKsqrLYrxsqwdXGj7KWDOhuAcxwmYa6ztnDOYPuesM9k99XE0cSibUvdxZBv78mRQNC4UquBYjOWhqmPk4SvSYnKNQz5HxdKSUxNCbuFsSDOebL8RQ5hEqKsf6IVefMwOYUOor6J248EAqA64OgWMZRTa6j3nnbd9R6WECt-ylpsvOZcfzlhTIw9aQVBo',
    alt: 'Modern white desk lamp with adjustable arm',
  },
  {
    name: 'Ceramic Vase',
    price: '$45',
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvlKScu1eMDJxLvrICo0Xt4KlhfnMSmK72Dv1bu1Ns4dz2paqAvCUsN64j7rGsGQkxJ1tnLPUpSJAODBK7PlyjJfi7oN7KCBhDpfHqkNMjNKgS2_o4AO3dP99domrKAnsrHvSMYRltNqNZ5TDGhDdn81xYgbVnY_3m_AvLxxtV_-mN7E4krxjLGi3eh4_g9VskkR_iLMz_ZkyLiQQ6onD7GJz0GKPTmkjkqDsiBYI8Ph0_bDb11IuCKh_COJ0BkEdEuMTA3Te20NY',
    alt: 'Minimalist ceramic white vase with dried flowers',
  },
  {
    name: 'Coffee Table',
    price: '$299',
    category: 'Furniture',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh8oeOiAd-0lrVtkkJR98Tg6wfIrXVHqFv4yIgf8_qLF8r82tLxr9pB5Md5hL8AvS1Upj47oucKXf4BMdgzZWSzv839nugokbQYRp08tsPlJ43Vta6Xcg0UnCqIcWyobv3K7-RwqS6sWxpYvx5h3c7FUBtgAwJOHnsdasw181LQDsNtenlMhHAZMIF3e_zQL1psfS-6jw0ITwzr5UUorII8syOV8jFbv6a_CFwxzzArNKl5t3CRPrMU7pNN19H_Z33k8ahCsht-os',
    alt: 'Wooden round coffee table with books',
  },
]

export default function Homepage() {
  return (
    <div className="relative flex flex-col min-h-screen w-full bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-50 overflow-x-hidden">
      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="@container">
            <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center">
              {/* Text Content */}
              <div className="flex flex-col items-start gap-6 md:w-1/2">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                    The Modern Chair
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                    Form meets function in our latest collection. Experience comfort without compromising on style.
                  </p>
                </div>
                <button className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-[#137fec] hover:bg-blue-600 text-white font-bold text-base tracking-wide transition-all shadow-lg shadow-blue-500/30">
                  Shop Collection
                </button>
              </div>
              {/* Hero Image */}
              <div className="w-full md:w-1/2">
                <div className="relative w-full aspect-[4/3] md:aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                  <div 
                    className="absolute inset-0 bg-center bg-cover transition-transform duration-700 hover:scale-105" 
                    data-alt="Modern beige armchair in a bright minimalist living room" 
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcnT01XlIj8Wty6pMGxwW-tOA_RiqpsRwQzEk5xofP4YyfenIiZkRv0CQXNv23OZbzDh2CJoIZhxUeqvYNQrG7gaVqZnsq9oWvf9PfXF5Ec9W70KiYGwAe6Khtra7q52G3bLB0p1l7W87ZXPbbxp2YRc4ACEG1LURQ9-JL4Repd6QaY6sh0tQn7SjpjL26SV7dZrZcdI6YqKU8MI-_8rjXy2hpM6XdCSZmprNUjPmvuAp83JYxhzxXnpWxz69EpcL7nBp46YBGCBw")' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Shop by Category</h2>
            <a className="hidden sm:block text-sm font-medium text-[#137fec] hover:text-blue-600" href="#">View all categories →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <a key={category.title} className="group block space-y-3" href={category.href}>
                <div className="relative w-full aspect-[3/4] overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <div
                    className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105"
                    data-alt={category.alt}
                    style={{ backgroundImage: `url("${category.image}")` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Trending Now */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-8">Trending Now</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {PRODUCTS.map((product) => (
              <div key={product.name} className="group flex flex-col gap-3">
                <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <div
                    className="w-full h-full bg-center bg-cover"
                    data-alt={product.alt}
                    style={{ backgroundImage: `url("${product.image}")` }}
                  ></div>
                  <button className="absolute bottom-3 right-3 p-2 bg-white dark:bg-slate-900 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity text-[#137fec] hover:bg-slate-50">
                    <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                  </button>
                </div>
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-base font-medium text-slate-900 dark:text-white">{product.name}</h3>
                    <span className="text-sm font-semibold text-[#137fec]">{product.price}</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{product.category}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="w-full bg-slate-50 dark:bg-slate-800 py-20 border-t border-slate-200 dark:border-slate-700">
          <div className="max-w-xl mx-auto px-4 text-center">
            <span className="material-symbols-outlined text-4xl text-[#137fec] mb-4">mail</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Join our list</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8">Sign up for updates on new collections and exclusive offers.</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#137fec] focus:border-transparent" 
                placeholder="Your email address" 
                type="email"
              />
              <button className="px-6 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:opacity-90 transition-opacity" type="button">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
