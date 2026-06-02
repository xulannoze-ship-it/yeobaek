/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Coffee' | 'Tea' | 'Dessert' | 'Bakery' | 'Seasonal Specials' | 'Goods';

export interface MenuItem {
  id: string;
  name: string;
  nameKo?: string;
  category: Category | string;
  price: number; // Numeric value
  currency: 'KRW' | 'USD';
  status: 'ACTIVE' | 'SOLD_OUT' | 'DRAFT';
  description: string;
  descriptionKo?: string;
  imageUrl: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  options?: {
    milk?: string;
    temperature?: string;
  };
}

export interface Order {
  id: string; // e.g., "#ORD-2841"
  customerName: string;
  phoneNumber: string;
  pickupTime: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: 'KRW' | 'USD';
  status: 'COMPLETED' | 'PENDING' | 'CANCELLED';
  createdAt: string; // ISO string or relative
}

export interface SystemActivity {
  id: string;
  text: string;
  timestamp: string; // relative time representation
  type: 'SYNC' | 'ADD' | 'UPDATE' | 'ORDER';
}
