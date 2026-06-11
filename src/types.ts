/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  rating: number;
  reviewsCount: number;
  deliveryTime: number; // in minutes
  image: string;
  ingredients: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  spiceLevel?: 0 | 1 | 2 | 3; // 0 for sweet/not spicy, 3 is highly spicy
  customizerOptions?: {
    extraChutney?: boolean;
    extraSambar?: boolean;
    gheeAddon?: boolean;
    sweetAddon?: boolean;
  };
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customization: {
    extraChutney: boolean;
    extraSambar: boolean;
    gheeAddon: boolean;
    sweetAddon: boolean;
    spiceLevel: number;
  };
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrderValue: number;
  description: string;
}

export interface CateringBooking {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  guestsCount: number;
  eventType: 'Wedding' | 'Corporate' | 'Housewarming' | 'Birthday' | 'Religious' | 'Other';
  menuSelection: string[];
  specialInstructions: string;
}

export interface OrderStatus {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  status: 'received' | 'preparing' | 'delivery' | 'delivered';
  eta: number; // remaining minutes
  address: string;
  createdAt: string;
}
