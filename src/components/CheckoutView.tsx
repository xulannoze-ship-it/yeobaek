/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CartItem } from '../types';
import { i18n, Language } from '../i18n';

interface CheckoutViewProps {
  cart: CartItem[];
  onPlaceOrder: (details: {
    customerName: string;
    phoneNumber: string;
    pickupTime: string;
    notes?: string;
  }) => void;
  onEditCart: () => void;
  language: Language;
}

export default function CheckoutView({
  cart,
  onPlaceOrder,
  onEditCart,
  language
}: CheckoutViewProps) {
  const t = i18n[language];

  // Contact details state
  const [customerName, setCustomerName] = useState(language === 'ko' ? '이지원' : 'Lee Ji-won');
  const [phoneNumber, setPhoneNumber] = useState('+82 010 3345 8892');
  const [pickupTime, setPickupTime] = useState('11:00 AM - 12:00 PM');
  const [notes, setNotes] = useState(language === 'ko' ? '커피용 원두는 핸드드립용으로 곱게 갈아주세요.' : 'Please grind the beans for pour over.');

  // Form errors
  const [error, setError] = useState('');

  // Calculate cart summaries
  const subtotal = cart.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
  const taxRate = 0.0; // matching Screenshot 2 where tax is ₩0
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const activeCurrency = cart.length > 0 ? cart[0].menuItem.currency : 'KRW';
  const currencySymbol = activeCurrency === 'USD' ? '$' : '₩';
  const displayPrice = (val: number) => {
    if (activeCurrency === 'USD') {
      return `${currencySymbol}${val.toFixed(2)}`;
    } else {
      return `${currencySymbol}${val.toLocaleString()}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phoneNumber || !pickupTime) {
      setError(language === 'ko' ? '모든 필수 입력 필드를 채워주세요.' : 'Please fill out all required fields.');
      return;
    }
    setError('');
    onPlaceOrder({
      customerName,
      phoneNumber,
      pickupTime,
      notes
    });
  };

  return (
    <div id="checkout-view" className="bg-background pt-32 pb-24 px-4 sm:px-6 md:px-12 max-w-[1240px] mx-auto min-h-screen">
      {/* Visual Header */}
      <header className="mb-12">
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
          {t.checkoutTitle}
        </span>
        <h1 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
          {t.navCheckout}
        </h1>
        <p className="font-sans text-xs text-on-surface-variant font-light tracking-wide mt-2">
          {t.checkoutSub}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Forms */}
        <div id="checkout-form-container" className="lg:col-span-7 bg-surface-container-low p-6 sm:p-8 rounded border border-outline/10 shadow-xl">
          <h2 className="eb-garamond text-2xl font-light text-on-background mb-6 tracking-wide">
            {t.cusPickup}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="text-error text-xs font-sans font-bold tracking-wider uppercase">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                  {t.cusName} *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-on-background py-2 text-sm outline-none transition-all placeholder:text-outline-variant font-light text-on-background font-sans"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                  {t.cusPhone} *
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-on-background py-2 text-sm outline-none transition-all placeholder:text-outline-variant font-light text-on-background font-mono"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                {t.cusPickup} *
              </label>
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="bg-transparent border-b border-outline focus:border-on-background py-2 text-xs outline-none transition-all text-on-background font-sans"
                required
              >
                <option className="bg-surface text-on-surface" value="10:30 AM - 11:30 AM">10:30 AM - 11:30 AM</option>
                <option className="bg-surface text-on-surface" value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                <option className="bg-surface text-on-surface" value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                <option className="bg-surface text-on-surface" value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                <option className="bg-surface text-on-surface" value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                {t.cusNotes}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="bg-transparent border border-outline/10 focus:border-on-background p-3 rounded text-xs outline-none transition-all placeholder:text-outline-variant resize-none font-sans font-light text-on-background"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary text-background py-4 rounded font-sans text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-on-background hover:text-background transition-all duration-300 shadow cursor-pointer active:scale-98"
              >
                {t.orderButton}
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Order Summary Card */}
        <div id="checkout-summary-card" className="lg:col-span-5 bg-surface-container p-6 sm:p-8 rounded border border-outline/10 shadow-2xl space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-outline-variant/15">
            <h2 className="eb-garamond text-2xl font-light text-on-background tracking-wide">
              {t.summaryTitle}
            </h2>
            <button
              id="summary-edit-btn"
              onClick={onEditCart}
              className="font-sans text-[10px] font-bold tracking-widest text-primary hover:text-on-background underline transition-colors cursor-pointer uppercase"
            >
              {t.backToMenu}
            </button>
          </div>

          <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
            {cart.map((cartItem) => {
              const cartItemName = language === 'ko' && cartItem.menuItem.nameKo ? cartItem.menuItem.nameKo : cartItem.menuItem.name;
              return (
                <div key={cartItem.menuItem.id} className="flex justify-between items-center text-xs font-sans">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded bg-surface overflow-hidden shrink-0 border border-outline/10">
                      <img
                        className="w-full h-full object-cover"
                        alt={cartItemName}
                        src={cartItem.menuItem.imageUrl}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <span className="font-semibold text-on-background tracking-wide block">{cartItemName}</span>
                      <span className="text-outline text-[10px]">Qty: {cartItem.quantity}</span>
                    </div>
                  </div>
                  <span className="font-semibold font-mono text-on-background">
                    {displayPrice(cartItem.menuItem.price * cartItem.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pt-4 border-t border-outline-variant/15 font-sans text-xs pb-2 uppercase tracking-wider">
            <div className="flex justify-between text-on-surface-variant">
              <span>{t.subtotal}</span>
              <span className="font-mono">{displayPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Delivery / Pickup Fee</span>
              <span className="text-primary font-bold">Free</span>
            </div>
            <div className="flex justify-between text-outline">
              <span>{t.taxVal}</span>
              <span className="font-mono">{displayPrice(tax)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-outline-variant/15 text-on-background">
            <span className="eb-garamond text-xl font-light tracking-wider">Total</span>
            <span className="font-mono text-2xl font-bold text-primary">{displayPrice(total)}</span>
          </div>

          <div className="text-center pt-4 border-t border-outline/5">
            <span className="font-sans text-[9px] tracking-widest text-outline uppercase block leading-normal">
              {t.cardInfo}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
