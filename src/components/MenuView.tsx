/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, CartItem, Category } from '../types';
import { i18n, Language } from '../i18n';

interface MenuViewProps {
  menuItems: MenuItem[];
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateCartQuantity: (itemId: string, delta: number) => void;
  onCheckout: () => void;
  language: Language;
}

export default function MenuView({
  menuItems,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onCheckout,
  language
}: MenuViewProps) {
  const t = i18n[language];

  const [activeCategory, setActiveCategory] = useState<Category>('Coffee');
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Choose currency display: defaults to KRW on Korean language, USD otherwise
  const [currencyView, setCurrencyView] = useState<'USD' | 'KRW'>(language === 'ko' ? 'KRW' : 'USD');

  // Sync default currency on language switch
  useEffect(() => {
    setCurrencyView(language === 'ko' ? 'KRW' : 'USD');
  }, [language]);

  // Categories requested
  const categoriesList: Category[] = ['Coffee', 'Tea', 'Dessert', 'Bakery', 'Seasonal Specials', 'Goods'];

  const categoryLabels: Record<Language, Record<string, string>> = {
    en: {
      'Coffee': 'Coffee',
      'Tea': 'Tea',
      'Dessert': 'Dessert',
      'Bakery': 'Bakery',
      'Seasonal Specials': 'Seasonal Specials',
      'Goods': 'Vessels & Beans'
    },
    ko: {
      'Coffee': '커피',
      'Tea': '잎차 • 티',
      'Dessert': '사색 디저트',
      'Bakery': '구움 과자 • 브레드',
      'Seasonal Specials': '계절 정기 특선',
      'Goods': '도품 및 하우스 원두'
    }
  };

  // Filter items matching the current category and currency
  const filteredItems = menuItems.filter((item) => {
    return (
      item.category.toLowerCase() === activeCategory.toLowerCase() &&
      item.currency === currencyView
    );
  });

  // Calculate cart summaries based on currency of content
  const subtotal = cart.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
  const taxRate = currencyView === 'KRW' ? 0.0 : 0.1; // 10% VAT in USD, 0 tax display in KRW to match screen
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const activeCurrency = cart.length > 0 ? cart[0].menuItem.currency : currencyView;
  const currencySymbol = activeCurrency === 'USD' ? '$' : '₩';
  
  const displayPrice = (val: number, curr?: 'USD' | 'KRW') => {
    const actCurr = curr || activeCurrency;
    if (actCurr === 'USD') {
      return `$${val.toFixed(2)}`;
    } else {
      return `₩${val.toLocaleString()}`;
    }
  };

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div id="menu-view" className="bg-background pt-32 pb-24 px-4 sm:px-6 md:px-12 max-w-[1240px] mx-auto min-h-screen relative">
      
      {/* 1. Header with details layout */}
      <header className="mb-14 text-center md:text-left">
        <span className="font-sans text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-3 block">
          Yeobaek Brew Table
        </span>
        <h1 className="eb-garamond text-4xl sm:text-5xl font-light text-on-background mb-4 tracking-wider select-none">
          {t.menuTitle}
        </h1>
        <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed tracking-wider font-light">
          {t.menuSubtitle}
        </p>
      </header>

      {/* 2. Interactive Controls bar: Categories + Currency Selector */}
      <div className="sticky top-20 bg-background/95 backdrop-blur-md z-40 py-5 mb-12 border-b border-outline-variant/10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
        
        {/* Scrollable Category Switchers */}
        <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`pb-2.5 font-sans text-xs uppercase tracking-[0.2em] transition-all cursor-pointer whitespace-nowrap border-b-2 relative ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? 'border-primary text-primary font-bold'
                  : 'border-transparent text-outline hover:text-primary'
              }`}
            >
              {categoryLabels[language][cat] || cat}
            </button>
          ))}
        </div>

        {/* Currency View Toggler (USD/KRW) */}
        <div className="flex items-center gap-3 shrink-0 self-end md:self-auto bg-surface-container p-1 rounded border border-outline/15 shadow-inner">
          <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline pl-2.5">
            {t.activeCurrency}
          </span>
          <button
            onClick={() => setCurrencyView('KRW')}
            className={`px-3 py-1.5 rounded font-mono text-[10px] tracking-widest transition-all ${
              currencyView === 'KRW'
                ? 'bg-primary text-background font-bold shadow'
                : 'text-outline hover:text-primary'
            }`}
          >
            ₩ KRW
          </button>
          <button
            onClick={() => setCurrencyView('USD')}
            className={`px-3 py-1.5 rounded font-mono text-[10px] tracking-widest transition-all ${
              currencyView === 'USD'
                ? 'bg-primary text-background font-bold shadow'
                : 'text-outline hover:text-primary'
            }`}
          >
            $ USD
          </button>
        </div>
      </div>

      {/* 3. Grid of Menu Cards with dual labels */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-24 bg-surface-container rounded border border-outline-variant/10 max-w-lg mx-auto">
          <span className="material-symbols-outlined text-[36px] text-primary mb-3">hourglass_empty</span>
          <p className="font-sans text-xs tracking-wider uppercase text-outline font-semibold">
            {language === 'ko' 
              ? '지정한 규격의 메뉴 대장을 준비하고 있습니다.' 
              : 'Baristas are preparing items in this spec.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => {
            const localizedName = language === 'ko' && item.nameKo ? item.nameKo : item.name;
            const localizedDesc = language === 'ko' && item.descriptionKo ? item.descriptionKo : item.description;

            return (
              <motion.div
                key={item.id}
                className="group bg-surface border border-outline-variant/10 p-6 rounded hover:border-primary/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
              >
                <div>
                  {/* Photo container */}
                  <div className="aspect-[4/3] mb-6 overflow-hidden bg-surface-container rounded border border-outline-variant/10 relative">
                    <img
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-90"
                      alt={localizedName}
                      src={item.imageUrl}
                      referrerPolicy="no-referrer"
                    />
                    {item.status === 'SOLD_OUT' && (
                      <div className="absolute inset-0 bg-background/80 backdrop-blur-[2.5px] flex items-center justify-center">
                        <span className="px-3 py-1 bg-surface border border-outline text-primary text-[10px] font-bold uppercase tracking-[0.2em] rounded">
                          {t.outOfStock}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title and price info */}
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <h3 className="eb-garamond text-xl sm:text-2xl font-normal text-on-background tracking-wide">
                      {localizedName}
                    </h3>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-primary tracking-wide pt-0.5 whitespace-nowrap pb-1">
                      {displayPrice(item.price, item.currency)}
                    </span>
                  </div>

                  {/* Poetic description */}
                  <p className="font-sans text-xs text-on-surface-variant font-light leading-relaxed tracking-wider mb-6 min-h-[48px]">
                    {localizedDesc}
                  </p>
                </div>

                {/* Interactive Order Action CTA */}
                <button
                  disabled={item.status === 'SOLD_OUT'}
                  onClick={() => onAddToCart(item)}
                  className={`w-full py-4 font-sans text-[10px] uppercase tracking-[0.25em] rounded font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    item.status === 'SOLD_OUT'
                      ? 'bg-surface-container-high border border-outline/20 text-outline cursor-not-allowed'
                      : 'bg-on-background text-background hover:bg-primary hover:text-background'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                  {language === 'ko' ? '예약 대장 추가' : 'Add to Draft'}
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 4. Floating checkout indicator */}
      <button
        id="floating-cart-trigger"
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 bg-primary text-background w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-40 transition-transform active:scale-90 hover:scale-110 cursor-pointer border border-primary-fixed-variant"
      >
        <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-tertiary text-on-tertiary text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-background font-semibold font-mono">
            {cartCount}
          </span>
        )}
      </button>

      {/* 5. CART DRAWER COMPONENT */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Overlay */}
            <motion.div
              id="cart-overlay"
              className="fixed inset-0 bg-on-background/35 backdrop-blur-sm z-50 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />

            {/* Slide-out Panel */}
            <motion.aside
              id="cart-drawer-aside"
              className="fixed right-0 top-0 h-full w-full md:w-[420px] bg-surface z-[60] shadow-2xl flex flex-col pointer-events-auto border-l border-outline-variant/10"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            >
              {/* Drawer header */}
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low">
                <div>
                  <h2 className="eb-garamond text-2xl font-light text-on-background tracking-wider">
                    {t.cartDraft}
                  </h2>
                  <span className="font-sans text-[9px] text-outline uppercase tracking-widest block mt-0.5">
                    {cartCount} {language === 'ko' ? '개 선택물' : 'Items'} Selected
                  </span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-surface-container transition-colors cursor-pointer text-on-background"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Items in vessel scroll space */}
              <div className="flex-grow p-6 overflow-y-auto space-y-6 custom-scrollbar bg-surface select-none">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 px-6">
                    <span className="material-symbols-outlined text-outline text-[40px]">
                      shopping_bag
                    </span>
                    <p className="font-sans text-xs text-on-surface-variant tracking-wider leading-relaxed font-light">
                      {t.noCartItems}
                    </p>
                  </div>
                ) : (
                  cart.map((cartItem) => {
                    const cartName = language === 'ko' && cartItem.menuItem.nameKo ? cartItem.menuItem.nameKo : cartItem.menuItem.name;
                    return (
                      <motion.div
                        key={cartItem.menuItem.id}
                        className="flex gap-4 items-center bg-surface-container-lowest p-3 rounded border border-outline/5 shadow-sm"
                        layout
                      >
                        <div className="w-14 h-14 bg-surface-container rounded overflow-hidden shrink-0 shadow-sm border border-outline-variant/20">
                          <img
                            className="w-full h-full object-cover"
                            alt={cartName}
                            src={cartItem.menuItem.imageUrl}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="font-sans text-xs font-semibold text-on-background leading-normal tracking-wide truncate">
                            {cartName}
                          </p>
                          <p className="font-sans text-[10px] text-outline tracking-wider mt-0.5 uppercase">
                            {cartItem.menuItem.category}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono text-xs font-semibold text-on-background mb-2">
                            {displayPrice(cartItem.menuItem.price * cartItem.quantity, cartItem.menuItem.currency)}
                          </p>
                          <div className="flex items-center gap-1.5 bg-surface-container-high px-2 py-1 rounded-full border border-outline-variant/15 justify-end">
                            <button
                              onClick={() => onUpdateCartQuantity(cartItem.menuItem.id, -1)}
                              className="w-4 h-4 rounded-full bg-background hover:bg-primary hover:text-background flex items-center justify-center text-[10px] font-bold cursor-pointer transition-colors shadow-sm text-on-background"
                            >
                              -
                            </button>
                            <span className="text-[10px] font-semibold w-4 text-center font-mono text-on-background">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateCartQuantity(cartItem.menuItem.id, 1)}
                              className="w-4 h-4 rounded-full bg-background hover:bg-primary hover:text-background flex items-center justify-center text-[10px] font-bold cursor-pointer transition-colors shadow-sm text-on-background"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {/* Calculator Panel */}
              <div className="p-6 bg-surface-container border-t border-outline-variant/20 space-y-4">
                <div className="flex justify-between font-sans text-xs tracking-wider text-on-surface-variant uppercase">
                  <span>{t.subtotal}</span>
                  <span className="font-semibold font-mono">{displayPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between font-sans text-xs tracking-wider text-outline uppercase">
                  <span>{t.taxVal}</span>
                  <span className="font-semibold font-mono">{displayPrice(tax)}</span>
                </div>
                <div className="flex justify-between eb-garamond text-2xl border-t border-outline-variant/20 pt-4 text-on-background">
                  <span>{t.totalVal}</span>
                  <span className="font-bold font-mono text-primary">{displayPrice(total)}</span>
                </div>

                <button
                  disabled={cart.length === 0}
                  onClick={() => {
                    setIsCartOpen(false);
                    onCheckout();
                  }}
                  className={`w-full py-4 rounded font-sans text-[10px] font-bold uppercase tracking-[0.25em] cursor-pointer transition-all duration-300 shadow-lg ${
                    cart.length === 0
                      ? 'bg-outline-variant border border-outline/10 text-outline cursor-not-allowed shadow-none'
                      : 'bg-primary text-background hover:bg-on-background hover:text-background'
                  }`}
                >
                  {t.checkoutCTA}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
