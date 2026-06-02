/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, Order, SystemActivity, Category } from '../types';
import { i18n, Language } from '../i18n';

interface AdminPortalProps {
  menuItems: MenuItem[];
  orders: Order[];
  activities: SystemActivity[];
  onAddMenuItem: (item: MenuItem) => void;
  onUpdateItemStatus: (id: string, status: 'ACTIVE' | 'SOLD_OUT' | 'DRAFT') => void;
  onUpdateOrderStatus: (id: string, status: 'COMPLETED' | 'PENDING' | 'CANCELLED') => void;
  onDeleteItem: (id: string) => void;
  language: Language;
}

export default function AdminPortal({
  menuItems,
  orders,
  activities,
  onAddMenuItem,
  onUpdateItemStatus,
  onUpdateOrderStatus,
  onDeleteItem,
  language
}: AdminPortalProps) {
  const t = i18n[language];

  // Tabs for sub-sections of management
  const [activeTab, setActiveTab] = useState<'ITEMS' | 'ORDERS' | 'LOGS'>('ITEMS');

  // Modal State for Adding Item (Bilingual)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemNameKo, setNewItemNameKo] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<Category | string>('Coffee');
  const [newItemPrice, setNewItemPrice] = useState(6500);
  const [newItemCurrency, setNewItemCurrency] = useState<'KRW' | 'USD'>('KRW');
  const [newItemStatus, setNewItemStatus] = useState<'ACTIVE' | 'SOLD_OUT' | 'DRAFT'>('ACTIVE');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemDescKo, setNewItemDescKo] = useState('');
  const [newItemImage, setNewItemImage] = useState('https://lh3.googleusercontent.com/aida-public/AB6AXuDA9Rdv__8kU8_FQDGzxCkB-cUlPwOILJY3bDXvc0z56Is_S9_JLAycz5F7rKAAtLTglt328u11H1XmB9-hYs3p0xQepXa3FugrbN6JI8CowWxGxly-_NjNA7dP3_NhP4-aDSbnkvnqd49XxiSeshSdqIiZA1sHZuKpjUinbr3oKNz24xqEa47HinCCebZCtCE7WMUwQRqhdtEjdsifQsrZr1x-ZMtvocK2q-ghok5VomrWy-iMxL3lIBd63a6BAMSORf3-Dlz7ma4');

  // Stats calculation
  const totalSalesKRW = orders
    .filter(o => o.status === 'COMPLETED' && o.currency === 'KRW')
    .reduce((acc, curr) => acc + curr.total, 0) + 12480000; // seed stats matching Screenshot 1

  const completedCount = orders.filter(o => o.status === 'COMPLETED').length + 317; // seed stats matching Screenshot 1
  const draftCount = menuItems.filter(item => item.status === 'DRAFT').length + 9; // seed stats matching Screenshot 1

  // Handle addition
  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) {
      alert(language === 'ko' ? '필수 대장 필드들을 기재해 주세요.' : 'Please fill out required fields');
      return;
    }

    const createdItem: MenuItem = {
      id: `item-custom-${Date.now()}`,
      name: newItemName,
      nameKo: newItemNameKo || newItemName,
      category: newItemCategory,
      price: Number(newItemPrice),
      currency: newItemCurrency,
      status: newItemStatus,
      description: newItemDesc || 'An artisan handcrafted addition to our catalog.',
      descriptionKo: newItemDescKo || '여백 대장에 조용히 등재된 수장 공예 특화품입니다.',
      imageUrl: newItemImage
    };

    onAddMenuItem(createdItem);
    setIsAddModalOpen(false);

    // Reset fields
    setNewItemName('');
    setNewItemNameKo('');
    setNewItemDesc('');
    setNewItemDescKo('');
    setNewItemPrice(6500);
  };

  return (
    <div id="admin-portal" className="bg-background pt-32 pb-24 px-4 sm:px-6 md:px-12 max-w-[1240px] mx-auto min-h-screen">
      
      {/* Portal Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
            {t.portalTitle}
          </span>
          <h1 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
            {language === 'ko' ? '여백 관리 콘솔' : 'Admin Operations Console'}
          </h1>
          <p className="font-sans text-xs text-on-surface-variant font-light tracking-wide mt-2">
            {t.portalSub}
          </p>
        </div>
        <button
          id="admin-add-item-btn"
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-background px-6 py-3.5 rounded font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-on-background hover:text-background transition-colors cursor-pointer shadow flex items-center gap-2 border border-primary/20"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          {t.addItemTitle}
        </button>
      </div>

      {/* KPI Stats Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Total Revenue Card */}
        <div id="stat-card-revenue" className="bg-surface border border-outline/10 p-6 rounded-lg flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
              {t.salesTitle}
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-on-background">
              ₩{totalSalesKRW.toLocaleString()}
            </p>
            <span className="text-[9px] text-[#C5A059] tracking-wider font-bold block uppercase mt-1">
              ↑ 12.4% vs last cycle
            </span>
          </div>
          <span className="material-symbols-outlined text-primary text-[32px]">
            payments
          </span>
        </div>

        {/* Cups Sold Card */}
        <div id="stat-card-orders" className="bg-surface border border-outline/10 p-6 rounded-lg flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
              {t.ordersTitle}
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-on-background">
              {completedCount}
            </p>
            <span className="text-[9px] text-[#C5A059] tracking-wider font-bold block uppercase mt-1">
              ↑ 8.2% monthly scale
            </span>
          </div>
          <span className="material-symbols-outlined text-primary text-[32px]">
            local_cafe
          </span>
        </div>

        {/* Drafts Card */}
        <div id="stat-card-drafts" className="bg-surface border border-outline/10 p-6 rounded-lg flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
              {t.activeItems}
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-on-background">
              {menuItems.length}
            </p>
            <span className="text-[9px] text-outline tracking-wider block uppercase mt-1">
              {draftCount} total drafts
            </span>
          </div>
          <span className="material-symbols-outlined text-primary text-[32px]">
            folder_open
          </span>
        </div>
      </div>

      {/* Main Container Workspace */}
      <div className="bg-surface border border-outline/10 rounded overflow-hidden shadow-2xl">
        {/* Navigation Tabs bar */}
        <div className="px-6 py-4 bg-surface-container border-b border-outline-variant/10 flex space-x-6 overflow-x-auto no-scrollbar">
          <button
            id="tab-btn-items"
            onClick={() => setActiveTab('ITEMS')}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer pb-2 transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'ITEMS' ? 'text-primary border-primary' : 'text-outline hover:text-primary border-transparent'
            }`}
          >
            {language === 'ko' ? '마스터 대장 카탈로그' : 'Active Offerings Map'}
          </button>
          <button
            id="tab-btn-orders"
            onClick={() => setActiveTab('ORDERS')}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer pb-2 transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'ORDERS' ? 'text-primary border-primary' : 'text-outline hover:text-primary border-transparent'
            }`}
          >
            {t.recentOrders} ({orders.length})
          </button>
          <button
            id="tab-btn-logs"
            onClick={() => setActiveTab('LOGS')}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer pb-2 transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'LOGS' ? 'text-primary border-primary' : 'text-outline hover:text-primary border-transparent'
            }`}
          >
            {language === 'ko' ? '데스크 무음 활동 일지' : 'Contemplative Event Log'}
          </button>
        </div>

        {/* View Layout Display */}
        <div className="p-6">
          {/* ITEMS MANAGEMENT SECTION */}
          {activeTab === 'ITEMS' && (
            <div className="overflow-x-auto select-none">
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-outline-variant/15 text-[9px] sm:text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">
                    <th className="py-3 px-4 w-10">
                      <input type="checkbox" className="rounded border-outline text-primary focus:ring-primary cursor-pointer accent-primary" defaultChecked />
                    </th>
                    <th className="py-3 px-4">{language === 'ko' ? '대표 속성 세부정보' : 'Offering properties'}</th>
                    <th className="py-3 px-4">{t.categoryLabel}</th>
                    <th className="py-3 px-4">{t.priceLabel}</th>
                    <th className="py-3 px-4">{t.statusLabel}</th>
                    <th className="py-3 px-4 text-right">{t.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10 text-on-background">
                  {menuItems.map((item) => {
                    const dispName = language === 'ko' && item.nameKo ? item.nameKo : item.name;
                    const dispDesc = language === 'ko' && item.descriptionKo ? item.descriptionKo : item.description;

                    return (
                      <tr key={item.id} className="hover:bg-surface-container/35 transition-colors">
                        <td className="py-4 px-4">
                          <input type="checkbox" className="rounded border-outline text-primary focus:ring-primary cursor-pointer accent-primary" />
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-4 min-w-[200px]">
                            <img
                              src={item.imageUrl}
                              alt={dispName}
                              className="w-12 h-12 rounded object-cover shadow-sm bg-surface-container border border-outline/10 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="font-semibold text-on-background text-sm">{dispName}</p>
                              <p className="text-[11px] text-outline-variant max-w-[220px] truncate mt-1 font-light tracking-wide">{dispDesc}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-[10px] font-bold text-outline-variant uppercase tracking-wider">
                          {item.category}
                        </td>
                        <td className="py-4 px-4 font-mono font-semibold text-on-background">
                          {item.currency === 'USD' ? `$${item.price.toFixed(2)}` : `₩${item.price.toLocaleString()}`}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            value={item.status}
                            onChange={(e) => onUpdateItemStatus(item.id, e.target.value as any)}
                            className={`text-[9px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wider transition-colors outline-none cursor-pointer border bg-surface text-on-background border-outline-variant/15 ${
                              item.status === 'ACTIVE'
                                ? 'text-[#C5A059]'
                                : item.status === 'SOLD_OUT'
                                ? 'text-outline/70'
                                : 'text-neutral-400'
                            }`}
                          >
                            <option value="ACTIVE">{language === 'ko' ? '활성 (ACTIVE)' : 'Active'}</option>
                            <option value="SOLD_OUT">{language === 'ko' ? '품절 (SOLD OUT)' : 'Sold Out'}</option>
                            <option value="DRAFT">{language === 'ko' ? '대기 (DRAFT)' : 'Draft'}</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                const proceed = confirm(language === 'ko' ? `정말로 대장에서 "${dispName}" 품목을 파기하시겠습니까?` : `Are you sure you want to delete ${dispName}?`);
                                if (proceed) onDeleteItem(item.id);
                              }}
                              className="p-1.5 rounded hover:bg-red-950/45 text-outline hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ORDERS MANAGEMENT SECTION */}
          {activeTab === 'ORDERS' && (
            <div className="space-y-6">
              {orders.length === 0 ? (
                <div className="text-center py-16 text-outline font-sans text-xs uppercase tracking-widest font-semibold">
                  {t.noOrders}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-outline-variant/15 text-[9px] sm:text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">
                        <th className="py-3 px-4">{t.idCol}</th>
                        <th className="py-3 px-4">{t.customerCol}</th>
                        <th className="py-3 px-4">{t.itemsCol}</th>
                        <th className="py-3 px-4">{t.cusPickup}</th>
                        <th className="py-3 px-4">{t.totalCol}</th>
                        <th className="py-3 px-4">{t.statusCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/10 text-on-background">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-surface-container/35 transition-colors">
                          <td className="py-4 px-4 font-semibold font-mono text-[#C5A059]">
                            {order.id}
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-semibold text-on-background">{order.customerName}</p>
                              <p className="text-[10px] sm:text-xs text-outline font-mono mt-0.5">{order.phoneNumber}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="space-y-1.5 min-w-[150px]">
                              {order.items.map((it, i) => {
                                const orderItemName = language === 'ko' && it.menuItem.nameKo ? it.menuItem.nameKo : it.menuItem.name;
                                return (
                                  <p key={i} className="text-xs text-on-surface-variant font-light tracking-wide">
                                    • {orderItemName} <span className="text-primary font-bold font-mono">x {it.quantity}</span>
                                  </p>
                                );
                              })}
                              {order.notes && (
                                <p className="text-[10px] text-outline/80 italic max-w-[250px] leading-relaxed border-t border-outline/5 pt-1 mt-1">
                                  "{order.notes}"
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-xs font-semibold text-outline-variant">
                            {order.pickupTime}
                          </td>
                          <td className="py-4 px-4 font-semibold font-mono text-on-background text-xs sm:text-sm">
                            {order.currency === 'USD' ? `$${order.total.toFixed(2)}` : `₩${order.total.toLocaleString()}`}
                          </td>
                          <td className="py-4 px-4">
                            <select
                              value={order.status}
                              onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                              className={`text-[9px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wider outline-none cursor-pointer border bg-surface text-on-background border-outline-variant/15 ${
                                order.status === 'COMPLETED'
                                  ? 'text-[#C5A059]'
                                  : order.status === 'PENDING'
                                  ? 'text-primary'
                                  : 'text-red-400'
                              }`}
                            >
                              <option value="PENDING">{t.orderPending}</option>
                              <option value="COMPLETED">{t.orderCompleted}</option>
                              <option value="CANCELLED">{t.orderCancelled}</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ACTIVITY LOG SECTION */}
          {activeTab === 'LOGS' && (
            <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="p-4 bg-surface-container border border-outline-variant/10 rounded flex justify-between items-center sm:gap-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      {activity.type === 'SYNC'
                        ? 'sync'
                        : activity.type === 'ADD'
                        ? 'add_circle'
                        : activity.type === 'UPDATE'
                        ? 'edit'
                        : 'shopping_bag'}
                    </span>
                    <span className="font-sans text-xs text-on-surface-variant font-light tracking-wide leading-relaxed">
                      {activity.text}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-outline font-bold shrink-0 pl-2">
                    {activity.timestamp}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal Dialog for Adding Item (FULLY BILINGUAL SUPPORT) */}
      <AnimatePresence>
        {isAddModalOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-on-background/40 backdrop-blur-xs z-50 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
            />
            <motion.div
              id="admin-add-modal"
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:max-w-xl md:mx-auto bg-surface p-6 sm:p-8 rounded z-[60] shadow-2xl border border-outline-variant/15 pointer-events-auto max-h-[90vh] overflow-y-auto no-scrollbar"
              initial={{ opacity: 0, scale: 0.95, y: '-45%' }}
              animate={{ opacity: 1, scale: 1, y: '-50%' }}
              exit={{ opacity: 0, scale: 0.95, y: '-45%' }}
            >
              <div className="flex justify-between items-center pb-4 border-b border-outline-variant/15 mb-6">
                <h2 className="eb-garamond text-2xl font-light text-on-background tracking-wide">
                  {t.addItemTitle}
                </h2>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-surface-container transition-colors cursor-pointer text-on-background"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <form onSubmit={handleAddNewItem} className="space-y-4">
                
                {/* 1. Name English */}
                <div className="flex flex-col">
                  <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                    {t.nameLabel} *
                  </label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g., Charcoal Sesame Mousse"
                    className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none transition-all text-on-background font-sans"
                    required
                  />
                </div>

                {/* 2. Name Korean */}
                <div className="flex flex-col">
                  <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                    {t.nameKoLabel}
                  </label>
                  <input
                    type="text"
                    value={newItemNameKo}
                    onChange={(e) => setNewItemNameKo(e.target.value)}
                    placeholder="예: 숯칠 검정깨 무스케이크"
                    className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none transition-all text-on-background font-sans"
                  />
                </div>

                {/* Categories & Currencies */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                      {t.categoryLabel}
                    </label>
                    <select
                      value={newItemCategory}
                      onChange={(e) => setNewItemCategory(e.target.value)}
                      className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none text-on-background font-sans"
                    >
                      <option className="bg-surface text-on-surface" value="Coffee">Coffee / 커피</option>
                      <option className="bg-surface text-on-surface" value="Tea">Tea / 티 • 잎차</option>
                      <option className="bg-surface text-on-surface" value="Dessert">Dessert / 디저트</option>
                      <option className="bg-surface text-on-surface" value="Bakery">Bakery / 브레드</option>
                      <option className="bg-surface text-on-surface" value="Seasonal Specials">Seasonal Specials / 시즌 특선</option>
                      <option className="bg-surface text-on-surface" value="Goods">Goods / 원두 소장용품</option>
                    </select>
                  </div>
 
                  <div className="flex flex-col">
                    <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                      {t.currencyLabel}
                    </label>
                    <select
                      value={newItemCurrency}
                      onChange={(e) => setNewItemCurrency(e.target.value as any)}
                      className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none text-on-background font-sans"
                    >
                      <option className="bg-surface text-on-surface" value="KRW">KRW (₩)</option>
                      <option className="bg-surface text-on-surface" value="USD">USD ($)</option>
                    </select>
                  </div>
                </div>

                {/* Price and status */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                      {t.priceLabel} *
                    </label>
                    <input
                      type="number"
                      value={newItemPrice}
                      onChange={(e) => setNewItemPrice(Number(e.target.value))}
                      className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none text-on-background font-mono font-semibold"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                      {t.statusLabel}
                    </label>
                    <select
                      value={newItemStatus}
                      onChange={(e) => setNewItemStatus(e.target.value as any)}
                      className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-xs outline-none text-on-background font-sans"
                    >
                      <option className="bg-surface text-on-surface" value="ACTIVE">Active / 활성</option>
                      <option className="bg-surface text-on-surface" value="SOLD_OUT">Sold Out / 매진</option>
                      <option className="bg-surface text-on-surface" value="DRAFT">Draft / 메이크 임시저장</option>
                    </select>
                  </div>
                </div>

                {/* Image asset URL */}
                <div className="flex flex-col">
                  <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                    {t.imageLabel}
                  </label>
                  <input
                    type="url"
                    value={newItemImage}
                    onChange={(e) => setNewItemImage(e.target.value)}
                    className="bg-transparent border-b border-outline focus:border-on-background py-1.5 text-[10px] outline-none text-on-background font-mono"
                  />
                </div>

                {/* Description English */}
                <div className="flex flex-col">
                  <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                    {t.descLabel}
                  </label>
                  <textarea
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                    placeholder="Enter visual sensory description..."
                    rows={2}
                    className="bg-transparent border border-outline/10 focus:border-on-background p-2.5 rounded text-xs outline-none resize-none font-sans font-light text-on-background"
                  />
                </div>

                {/* Description Korean */}
                <div className="flex flex-col">
                  <label className="font-sans text-[9px] font-bold uppercase tracking-widest text-outline mb-1">
                    {t.descKoLabel}
                  </label>
                  <textarea
                    value={newItemDescKo}
                    onChange={(e) => setNewItemDescKo(e.target.value)}
                    placeholder="메당 대장에 기록할 시적이고 정갈한 한글 묘사를 기재하세요..."
                    rows={2}
                    className="bg-transparent border border-outline/10 focus:border-on-background p-2.5 rounded text-xs outline-none resize-none font-sans font-light text-on-background"
                  />
                </div>

                {/* Confirm operations buttons */}
                <div className="pt-4 flex justify-end gap-3 border-t border-outline/5">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-5 py-2.5 border border-outline rounded font-sans text-[10px] font-bold uppercase tracking-widest text-secondary hover:text-on-background transition-colors cursor-pointer"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-primary text-background rounded font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-on-background hover:text-background transition-colors cursor-pointer shadow-md"
                  >
                    {t.save}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
