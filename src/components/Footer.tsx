

const FOOTER_LINKS = {
  shop: [
    { label: 'Furniture', href: '#' },
    { label: 'Lighting', href: '#' },
    { label: 'Accessories', href: '#' },
  ],
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'Pinterest', href: '#' },
  ],
}

export const Footer = () => {
    return (
      <footer className="bg-[#f6f7f8] dark:bg-[#101922] py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Minimalist Shop</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Curated lifestyle products for the modern home.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                {FOOTER_LINKS.shop.map((link) => (
                  <li key={link.label}>
                    <a className="hover:text-[#137fec]" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                {FOOTER_LINKS.social.map((link) => (
                    <li>
                        <a key={link.label} className="hover:text-[#137fec]" href={link.href}>
                            {link.label}
                        </a>
                    </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center md:text-left">
            <p className="text-sm text-slate-400">© 2023 Minimalist Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )
}