import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { navigation } from '../data/navigation';
import { Action } from './Action';
import { Logo } from './Logo';

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const desktopItems = navigation;

  return (
    <div
      className={twMerge(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-premium',
        'border-b border-forest-900/10 bg-ivory/95 backdrop-blur shadow-[0_8px_30px_rgba(11,32,20,0.04)]'
      )}>
      
      <header className="mx-auto flex max-w-content items-center gap-6 px-5 py-3.5 sm:px-8">
        <Logo tone="dark" />

        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-0.5 lg:flex">
          
          {desktopItems.map((item) => {
            const active = location.pathname.startsWith(item.to) && item.to !== '/';
            const isOpen = openMenu === item.label;
            const hideOnLg =
            item.label === 'Knowledge Centre' || item.label === 'Research';
            return (
              <div
                key={item.label}
                className={twMerge('relative', hideOnLg && 'hidden xl:block')}
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => item.children && setOpenMenu(null)}>
                
                {item.children ?
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMenu(isOpen ? null : item.label)}
                  className={twMerge(
                    'flex items-center gap-1 px-3 py-2 text-[13px] font-medium transition-colors duration-200 ease-premium',
                    'text-graphite hover:text-forest-800',
                    active && 'text-forest-800'
                  )}>
                  
                    {item.label}
                    <ChevronDownIcon
                    className={twMerge(
                      'h-3.5 w-3.5 transition-transform duration-200 ease-premium',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true" />
                  
                  </button> :

                <Link
                  to={item.to}
                  className={twMerge(
                    'block px-3 py-2 text-[13px] font-medium transition-colors duration-200 ease-premium',
                    'text-graphite hover:text-forest-800',
                    active && 'text-forest-800'
                  )}>
                  
                    {item.label}
                  </Link>
                }

                {item.children && isOpen ?
                <div className="absolute left-0 top-full w-[320px] pt-3">
                    <div className="border border-forest-900/10 bg-ivory p-2 shadow-[0_18px_48px_-24px_rgba(11,32,20,0.45)]">
                      <Link
                      to={item.to}
                      className="block px-4 py-3 font-display text-[11px] font-bold uppercase tracking-overline text-botanical transition-colors duration-200 ease-premium hover:bg-mist">
                      
                        {item.label} Overview
                      </Link>
                      <ul>
                        {item.children.map((child) =>
                      <li key={child.label}>
                            <Link
                          to={child.to}
                          className="block px-4 py-3 transition-colors duration-200 ease-premium hover:bg-mist">
                          
                              <span className="block font-display text-[14px] font-bold text-forest-900">
                                {child.label}
                              </span>
                              {child.blurb ?
                          <span className="mt-1 block text-[12.5px] leading-snug text-warmgrey">
                                  {child.blurb}
                                </span> :
                          null}
                            </Link>
                          </li>
                      )}
                      </ul>
                    </div>
                  </div> :
                null}
              </div>);

          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <div className="hidden items-center gap-2 xl:flex">
            <Action to="/farmers-partners" size="md" className="px-4">
              Partner With Bionexta
            </Action>
            <Action
              to="/contact"
              variant="secondary"
              size="md"
              className="px-4"
            >
              Talk to Our Team
            </Action>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className={twMerge(
            'ml-auto grid h-11 w-11 place-items-center border transition-colors duration-200 ease-premium lg:hidden',
            'border-forest-900/15 text-forest-900'
          )}>
          
          {mobileOpen ?
          <XIcon className="h-5 w-5" aria-hidden="true" /> :

          <MenuIcon className="h-5 w-5" aria-hidden="true" />
          }
        </button>
      </header>

      {mobileOpen ?
      <div
        id="mobile-navigation"
        className="h-[calc(100vh-68px)] overflow-y-auto border-t border-forest-900/10 bg-ivory px-5 pb-16 pt-4 lg:hidden">
        
          <nav aria-label="Mobile">
            <ul className="divide-y divide-forest-900/10">
              {navigation.map((item) =>
            <li key={item.label} className="py-1">
                  {item.children ?
              <>
                      <button
                  type="button"
                  onClick={() =>
                  setMobileGroup(
                    mobileGroup === item.label ? null : item.label
                  )
                  }
                  aria-expanded={mobileGroup === item.label}
                  className="flex w-full items-center justify-between py-3 text-left font-display text-[16px] font-bold text-forest-900">
                  
                        {item.label}
                        <ChevronDownIcon
                    className={twMerge(
                      'h-4 w-4 text-warmgrey transition-transform duration-200 ease-premium',
                      mobileGroup === item.label && 'rotate-180'
                    )}
                    aria-hidden="true" />
                  
                      </button>
                      {mobileGroup === item.label ?
                <ul className="mb-3 space-y-1 border-l border-sage-200 pl-4">
                          <li>
                            <Link
                      to={item.to}
                      className="block py-2 text-[14px] text-botanical">
                      
                              {item.label} Overview
                            </Link>
                          </li>
                          {item.children.map((child) =>
                  <li key={child.label}>
                              <Link
                      to={child.to}
                      className="block py-2 text-[14px] text-graphite">
                      
                                {child.label}
                              </Link>
                            </li>
                  )}
                        </ul> :
                null}
                    </> :

              <Link
                to={item.to}
                className="block py-3 font-display text-[16px] font-bold text-forest-900">
                
                      {item.label}
                    </Link>
              }
                </li>
            )}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3">
            <Action to="/farmers-partners" size="lg">
              Partner With Bionexta
            </Action>
            <Action to="/contact" variant="secondary" size="lg">
              Talk to Our Team
            </Action>
          </div>
        </div> :
      null}
    </div>);

}