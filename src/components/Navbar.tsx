import { motion } from 'motion/react';
import { i18n, Language } from '../i18n';

interface NavbarProps {
  currentView: 'HOME' | 'MENU' | 'CHECKOUT' | 'PORTAL';
  setView: (view: 'HOME' | 'MENU' | 'CHECKOUT' | 'PORTAL') => void;
  cartCount: number;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Navbar({ currentView, setView, cartCount, language, setLanguage }: NavbarProps) {
  const t = i18n[language];
  const navLinks: { label: string; view: 'HOME' | 'MENU' | 'CHECKOUT' | 'PORTAL' }[] = [
    { label: t.navHome, view: 'HOME' },
    { label: t.navMenu, view: 'MENU' },
    { label: t.navCheckout, view: 'CHECKOUT' },
    { label: t.navPortal, view: 'PORTAL' }
  ];

  return (
    <motion.nav
      id="top-navbar"
      className="fixed top-0 left-0 right-0 h-20 bg-background/85 backdrop-blur-md z-50 border-b border-outline-variant/20 px-4 sm:px-12 flex justify-between items-center animate-none"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Brand logo */}
      <button
        id="navbar-logo-btn"
        onClick={() => setView('HOME')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <span className="eb-garamond text-2xl font-light tracking-[0.2em] text-on-background group-hover:text-primary transition-colors flex items-center gap-2">
          여백 <span className="text-[12px] tracking-[0.3em] font-sans font-extralight text-outline uppercase">Yeobaek</span>
        </span>
      </button>

      {/* Nav Actions Links */}
      <div id="navbar-links" className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <button
            key={link.view}
            onClick={() => setView(link.view)}
            className={`font-sans text-xs uppercase tracking-[0.2em] pb-1 cursor-pointer transition-all border-b-2 ${
              currentView === link.view
                ? 'text-primary border-primary font-bold'
                : 'text-secondary border-transparent hover:text-primary hover:border-primary/40'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Auxiliary indicators (Shopping bag) */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Language Switcher */}
        <div className="flex items-center gap-2 border-r border-outline-variant/30 pr-3 mr-1">
          <button
            onClick={() => {
              setLanguage('en');
              (window as any)._lang = 'en'; // backup global representation
            }}
            className={`text-[10px] font-sans tracking-widest px-1.5 py-1 rounded transition-colors ${
              language === 'en'
                ? 'text-primary font-bold bg-surface-container'
                : 'text-secondary/70 hover:text-primary'
            }`}
          >
            EN
          </button>
          <span className="text-[9px] text-outline-variant/40">|</span>
          <button
            onClick={() => {
              setLanguage('ko');
              (window as any)._lang = 'ko'; // backup global representation
            }}
            className={`text-[10px] font-sans tracking-widest px-1.5 py-1 rounded transition-colors ${
              language === 'ko'
                ? 'text-primary font-bold bg-surface-container'
                : 'text-secondary/70 hover:text-primary'
            }`}
          >
            한국어
          </button>
        </div>

        <button
          id="navbar-bag-trigger"
          onClick={() => {
            if (currentView !== 'MENU') {
              setView('MENU');
            }
          }}
          className="relative p-2 rounded-full hover:bg-surface-container transition-colors cursor-pointer flex items-center justify-center text-on-background"
          title="Open Shopping Bag"
        >
          <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-tertiary text-on-tertiary text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>

        {/* Mobile menu triggers */}
        <div className="md:hidden flex">
          <select
            value={currentView}
            onChange={(e) => setView(e.target.value as any)}
            className="bg-surface-container border border-outline-variant/30 px-2 py-1 text-[10px] font-sans uppercase tracking-widest rounded outline-none text-on-background"
          >
            <option value="HOME">{t.navHome}</option>
            <option value="MENU">{t.navMenu}</option>
            <option value="CHECKOUT">{t.navCheckout}</option>
            <option value="PORTAL">{t.navPortal}</option>
          </select>
        </div>
      </div>
    </motion.nav>
  );
}
