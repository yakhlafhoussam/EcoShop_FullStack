import { defineStore } from 'pinia';
import api from '../services/api';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
  }),
  getters: {
    itemCount: () => this.items.reduce((sum, item) => sum + item.quantity, 0),
    total: () => this.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
  },
  actions: {
    async fetchCart() {
      this.loading = true;
      try {
        const { data } = await api.get('/cart');
        this.items = data;
      } finally {
        this.loading = false;
      }
    },
    async addToCart(productId, quantity = 1) {
      await api.post('/cart', { product_id: productId, quantity });
      await this.fetchCart();
    },
    async updateQuantity(cartItemId, quantity) {
      await api.put(`/cart/${cartItemId}`, { quantity });
      await this.fetchCart();
    },
    async removeFromCart(cartItemId) {
      await api.delete(`/cart/${cartItemId}`);
      await this.fetchCart();
    },
  },
});