import { useState } from 'react';
import { Button } from './Button';
import { Logo } from './Logo';
import { CartIcon, ChevronDownIcon, CloseIcon, MenuIcon, SearchIcon } from './icons';
import { Modal } from './Modal';
import { cn } from '../utils/cn';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#featured', dropdown: ['Featured Watches', 'Custom Builds', 'Refurbished'] },
  { label: 'Custom Orders', href: '#custom' },
  { label: 'About', href: '#quality' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="absolute left-0 top-0 z-40 w-full bg-gradient-to-b from-black via-black/80 to-transparent">
        <div className="mx-auto flex h-28 w-full max-w-[1120px] items-center justify-between px-5 sm:h-32 lg:px-[72px] xl:px-2">
          <Logo />

          <nav className="hidden items-center gap-8 font-sans text-[18px] uppercase tracking-wide text-white xl:gap-10 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <div key={item.label} className="group relative">
                <a href={item.href} className="watch-focus-ring flex items-center gap-2 py-4 transition hover:text-gold-300">
                  {item.label}
                  {item.dropdown && (
                    <ChevronDownIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white transition group-hover:text-gold-300" />
                  )}
                </a>
                {item.dropdown && (
                  <div className="invisible absolute left-0 top-full w-56 translate-y-3 border border-white/10 bg-panel p-3 opacity-0 shadow-2xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.dropdown.map((entry) => (
                      <a key={entry} href="#featured" className="watch-focus-ring block px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-gold-300">
                        {entry}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
            <button type="button" aria-label="Open search" className="watch-focus-ring text-white transition hover:text-gold-300" onClick={() => setSearchOpen(true)}>
              <SearchIcon className="h-10 w-10" />
            </button>
            <button type="button" aria-label="Open cart, 0 items" className="watch-focus-ring flex items-center gap-2 text-white transition hover:text-gold-300" onClick={() => setCartOpen(true)}>
              <CartIcon className="h-10 w-10" />
              <span className="font-sans text-2xl">0</span>
            </button>
          </div>

          <button type="button" className="watch-focus-ring text-white lg:hidden" aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>
            {mobileOpen ? <CloseIcon className="h-9 w-9" /> : <MenuIcon className="h-9 w-9" />}
          </button>
        </div>

        <div className={cn('overflow-hidden border-t border-white/10 bg-black/95 transition-all duration-300 lg:hidden', mobileOpen ? 'max-h-[480px]' : 'max-h-0')}>
          <nav className="mx-auto flex max-w-[1120px] flex-col px-5 py-5 font-sans uppercase tracking-wide" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className="watch-focus-ring border-b border-white/10 py-4 text-white transition hover:text-gold-300">
                {item.label}
              </a>
            ))}
            <div className="mt-5 flex gap-3">
              <Button className="flex-1 py-3 text-base" onClick={() => setSearchOpen(true)}>Search</Button>
              <Button className="flex-1 py-3 text-base" variant="outline" onClick={() => setCartOpen(true)}>Cart 0</Button>
            </div>
          </nav>
        </div>
      </header>

      <Modal title="Search watches" open={searchOpen} onClose={() => setSearchOpen(false)}>
        <form className="flex gap-3" role="search">
          <label className="sr-only" htmlFor="site-search">Search collection</label>
          <input id="site-search" className="watch-focus-ring min-w-0 flex-1 border border-white/10 bg-black px-4 py-3 font-sans text-white placeholder:text-white/35" placeholder="Search custom, vintage, refurbished..." />
          <Button className="px-5 py-3 text-base">Go</Button>
        </form>
      </Modal>

      <Modal title="Shopping cart" open={cartOpen} onClose={() => setCartOpen(false)}>
        <p className="font-sans text-white/75">Your cart is empty. Add a featured watch or start a custom order.</p>
        <Button className="mt-6 px-6 py-3 text-base" onClick={() => setCartOpen(false)}>Continue Shopping</Button>
      </Modal>
    </>
  );
}
