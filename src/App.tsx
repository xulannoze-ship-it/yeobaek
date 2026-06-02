/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import CheckoutView from './components/CheckoutView';
import AdminPortal from './components/AdminPortal';
import { INITIAL_MENU_ITEMS, INITIAL_ORDERS, INITIAL_ACTIVITIES } from './data';
import { MenuItem, CartItem, Order, SystemActivity } from './types';
import { i18n, Language } from './i18n';

export default function App() {
  const [currentView, setView] = useState<'HOME' | 'MENU' | 'CHECKOUT' | 'PORTAL'>('HOME');
  const [language, setLanguage] = useState<Language>('ko');

  // Master Global Lists State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [activities, setActivities] = useState<SystemActivity[]>(INITIAL_ACTIVITIES);

  // Pre-populate the shopping cart with the items from Screenshot 2
  // so the Checkout page starts fully loaded and resembles the screenshot instantly!
  const [cart, setCart] = useState<CartItem[]>([
    {
      menuItem: INITIAL_MENU_ITEMS.find(item => item.id === 'item-goods-1') || INITIAL_MENU_ITEMS[3],
      quantity: 1
    },
    {
      menuItem: INITIAL_MENU_ITEMS.find(item => item.id === 'item-goods-2') || INITIAL_MENU_ITEMS[4],
      quantity: 1
    }
  ]);

  // Global Notification / Toast State for delightful feedback
  const [notification, setNotification] = useState<{ id: string; message: string; type: 'success' | 'info' } | null>(null);

  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setNotification({ id, message, type });
    setTimeout(() => {
      setNotification(prev => (prev?.id === id ? null : prev));
    }, 4000);
  };

  // Add system activities helper
  const addSystemActivity = (text: string, type: 'SYNC' | 'ADD' | 'UPDATE' | 'ORDER') => {
    const newAct: SystemActivity = {
      id: `act-${Date.now()}`,
      text,
      timestamp: language === 'ko' ? '방금 전' : 'Just now',
      type
    };
    setActivities(prev => [newAct, ...prev]);
  };

  // Cart operations
  const handleAddToCart = (item: MenuItem) => {
    const t = i18n[language];
    const itemDisplayName = language === 'ko' && item.nameKo ? item.nameKo : item.name;

    setCart(prevCart => {
      // Rule: Can only have single currency items in cart to prevent calculation conflicts
      if (prevCart.length > 0 && prevCart[0].menuItem.currency !== item.currency) {
        triggerToast(t.cartConflict, 'info');
        return prevCart;
      }

      const existingIndex = prevCart.findIndex(cartItem => cartItem.menuItem.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1
        };
        triggerToast(t.addedToCart.replace('{name}', itemDisplayName));
        return updated;
      } else {
        triggerToast(t.addedToCart.replace('{name}', itemDisplayName));
        return [...prevCart, { menuItem: item, quantity: 1 }];
      }
    });

    addSystemActivity(
      language === 'ko' 
        ? `예약 도정 큐에 "${itemDisplayName}" 항목을 기입 추가함` 
        : `Added ${item.name} to current order draft`, 
      'ORDER'
    );
  };

  const handleUpdateCartQuantity = (itemId: string, delta: number) => {
    const t = i18n[language];
    
    setCart(prevCart => {
      const existingItem = prevCart.find(it => it.menuItem.id === itemId);
      if (!existingItem) return prevCart;

      const itemDisplayName = language === 'ko' && existingItem.menuItem.nameKo ? existingItem.menuItem.nameKo : existingItem.menuItem.name;
      const newQty = existingItem.quantity + delta;
      
      if (newQty <= 0) {
        triggerToast(t.removedFromCart.replace('{name}', itemDisplayName));
        addSystemActivity(
          language === 'ko' 
            ? `장바구니 큐에서 "${itemDisplayName}" 취소 파기함` 
            : `Removed ${existingItem.menuItem.name} from draft`, 
          'ORDER'
        );
        return prevCart.filter(it => it.menuItem.id !== itemId);
      } else {
        return prevCart.map(it => (it.menuItem.id === itemId ? { ...it, quantity: newQty } : it));
      }
    });
  };

  // Checkout Form Completion -> Creates live dashboard entry
  const handlePlaceOrder = (details: {
    customerName: string;
    phoneNumber: string;
    pickupTime: string;
    notes?: string;
  }) => {
    const t = i18n[language];
    const subtotal = cart.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
    const taxRate = 0.0; // matching Screenshot 2 where tax is ₩0
    const tax = subtotal * taxRate;
    const total = subtotal + tax;
    const currency = cart.length > 0 ? cart[0].menuItem.currency : 'KRW';

    const orderId = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      customerName: details.customerName,
      phoneNumber: details.phoneNumber,
      pickupTime: details.pickupTime,
      notes: details.notes,
      items: [...cart],
      subtotal,
      shipping: 0,
      tax,
      total,
      currency,
      status: 'PENDING',
      createdAt: language === 'ko' ? '방금 전' : 'Just now'
    };

    // Update global order queue
    setOrders(prev => [newOrder, ...prev]);

    // Logging & Notification updates
    triggerToast(t.orderPlaced.replace('{id}', orderId));
    addSystemActivity(
      language === 'ko' 
        ? `[예약접수] ${details.customerName}님이 ${details.pickupTime} 슬롯에 ${orderId} 예약서 기입완료` 
        : `${details.customerName} placed order ${orderId} for pickup at ${details.pickupTime}`, 
      'ORDER'
    );

    // Reset shopping cart
    setCart([]);

    // Instantly direct user to the management dashboard to view their order live!
    setView('PORTAL');
  };

  // Administration collection management
  const handleAddMenuItem = (item: MenuItem) => {
    const t = i18n[language];
    const itemDisplayName = language === 'ko' && item.nameKo ? item.nameKo : item.name;

    setMenuItems(prev => [item, ...prev]);
    triggerToast(t.itemRegistered.replace('{name}', itemDisplayName));
    
    addSystemActivity(
      language === 'ko' 
        ? `[품목증설] 신규 아티팩트 "${itemDisplayName}" 도정 대장부에 등재 완료` 
        : `New item "${item.name}" registered to ${item.category}`, 
      'ADD'
    );
  };

  const handleUpdateItemStatus = (id: string, status: 'ACTIVE' | 'SOLD_OUT' | 'DRAFT') => {
    setMenuItems(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
    const targetItem = menuItems.find(it => it.id === id);
    if (targetItem) {
      const itemDisplayName = language === 'ko' && targetItem.nameKo ? targetItem.nameKo : targetItem.name;
      const statusLabel = status === 'ACTIVE' ? 'ACTIVE' : status === 'SOLD_OUT' ? 'SOLD_OUT' : 'DRAFT';
      
      triggerToast(
        language === 'ko' 
          ? `"${itemDisplayName}" 상태가 ${statusLabel}(으)로 조율 완료되었습니다.` 
          : `"${targetItem.name}" status updated to ${status}.`
      );
      addSystemActivity(
        language === 'ko'
          ? `"${itemDisplayName}" 품목의 수장 상태를 ${statusLabel} 상태로 개정`
          : `Updated status of "${targetItem.name}" to ${status}`, 
        'UPDATE'
      );
    }
  };

  const handleUpdateOrderStatus = (id: string, status: 'COMPLETED' | 'PENDING' | 'CANCELLED') => {
    setOrders(prev =>
      prev.map(ord => (ord.id === id ? { ...ord, status } : ord))
    );
    
    triggerToast(
      language === 'ko' 
        ? `예약번호 ${id}번의 처리 상태가 ${status === 'COMPLETED' ? 'COMPLETED' : status === 'PENDING' ? 'PENDING' : 'CANCELLED'}(으)로 조율되었습니다.` 
        : `Order ${id} is now ${status}.`
    );
    addSystemActivity(
      language === 'ko'
        ? `예약대장 ID ${id}번의 흐름을 ${status} 상태로 개정`
        : `Status of Order ${id} changed to ${status}`, 
      'UPDATE'
    );
  };

  const handleDeleteItem = (id: string) => {
    const targetItem = menuItems.find(it => it.id === id);
    setMenuItems(prev => prev.filter(item => item.id !== id));
    if (targetItem) {
      const itemDisplayName = language === 'ko' && targetItem.nameKo ? targetItem.nameKo : targetItem.name;
      triggerToast(
        language === 'ko' 
          ? `대장부에서 "${itemDisplayName}" 품목을 폐기 파기했습니다.` 
          : `Deleted "${targetItem.name}" from catalog.`, 
        'info'
      );
      addSystemActivity(
        language === 'ko'
          ? `파기부서에서 "${itemDisplayName}" 품목을 영구 파기 처리`
          : `Removed "${targetItem.name}" from catalog`, 
        'UPDATE'
      );
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      {/* Dynamic Nav link menu */}
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        cartCount={cart.reduce((acc, curr) => acc + curr.quantity, 0)} 
        language={language}
        setLanguage={setLanguage}
      />

      {/* Screen Views Slider / Router */}
      <main className="relative min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {currentView === 'HOME' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HomeView
                onExploreMenu={() => setView('MENU')}
                onReadJournal={() => triggerToast(language === 'ko' ? "사색 저널 서재로 진입하는 중... 고요한 시간이 흐릅니다." : "Directing to journal... Stillness in reading.")}
                language={language}
              />
            </motion.div>
          )}

          {currentView === 'MENU' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <MenuView
                menuItems={menuItems}
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onCheckout={() => setView('CHECKOUT')}
                language={language}
              />
            </motion.div>
          )}

          {currentView === 'CHECKOUT' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <CheckoutView
                cart={cart}
                onPlaceOrder={handlePlaceOrder}
                onEditCart={() => setView('MENU')}
                language={language}
              />
            </motion.div>
          )}

          {currentView === 'PORTAL' && (
            <motion.div
              key="portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <AdminPortal
                menuItems={menuItems}
                orders={orders}
                activities={activities}
                onAddMenuItem={handleAddMenuItem}
                onUpdateItemStatus={handleUpdateItemStatus}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onDeleteItem={handleDeleteItem}
                language={language}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Shared Contemplative Footer */}
      <footer className="bg-surface-container py-16 px-6 border-t border-outline-variant/10 text-center">
        <div className="max-w-[1200px] mx-auto space-y-6 select-none">
          <p className="eb-garamond text-2xl font-light tracking-[0.25em] text-on-background">
            {language === 'ko' ? '여 백' : 'Y E O B A E K'}
          </p>
          <div className="flex flex-col sm:flex-row justify-center sm:space-x-6 gap-2 text-xs font-semibold text-[#C5A059] tracking-widest uppercase">
            <span>Seongsu-dong, Seoul</span>
            <span className="hidden sm:inline">•</span>
            <span>{language === 'ko' ? '정제된 공간 아틀리에' : 'Curated Stillness'}</span>
            <span className="hidden sm:inline">•</span>
            <span>{language === 'ko' ? '매일 오전 10:30 — 오후 9:00' : 'Everyday 10:30 AM — 9:00 PM'}</span>
          </div>
          <p className="font-sans text-[11px] text-outline opacity-90 tracking-wide leading-relaxed max-w-md mx-auto">
            {language === 'ko'
              ? '© 2026 주식회사 여백. 공간의 고유한 흐름과 감성의 디테일을 위해 정성을 다해 운영하고 있습니다.'
              : '© 2026 Yeobaek Cafe Inc. Crafted with absolute devotion to spatial breathing.'}
          </p>
        </div>
      </footer>

      {/* Elegant Pop-up Toast Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            id="global-toast-notification"
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-4 rounded shadow-2xl font-sans text-xs tracking-wider uppercase font-semibold flex items-center gap-2.5 z-50 pointer-events-auto ${
              notification.type === 'success'
                ? 'bg-on-background text-background border border-primary/20'
                : 'bg-primary text-background'
            }`}
            initial={{ opacity: 0, y: 50, scale: 0.95, x: '-50%' }}
            animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, y: 30, scale: 0.95, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="material-symbols-outlined text-[16px] text-[#C5A059]">
              {notification.type === 'success' ? 'check_circle' : 'info'}
            </span>
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
