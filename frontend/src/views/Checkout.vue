<template>
  <div class="checkout">
    <h1>Valider la commande</h1>
    <div v-if="success" class="success">
      <p>Commande passée avec succès!</p>
      <p>Un email de confirmation vous a été envoyé.</p>
      <router-link to="/produits">Continuer vos achats</router-link>
    </div>
    <form v-else @submit.prevent="placeOrder">
      <div class="summary">
        <h2>Récapitulatif</h2>
        <div v-for="item in items" :key="item.id">
          <span>{{ item.product?.name }} x {{ item.quantity }}</span>
          <span>{{ item.product?.price * item.quantity }} €</span>
        </div>
        <div class="total"><strong>Total: {{ total }} €</strong></div>
      </div>
      <div class="form-group">
        <label>Adresse de livraison</label>
        <textarea v-model="shippingAddress" required></textarea>
      </div>
      <button type="submit" :disabled="loading">{{ loading ? 'Traitement...' : 'Commander' }}</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, storeToRefs } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import api from '../services/api';

const router = useRouter();
const cart = useCartStore();
const { items, total } = storeToRefs(cart);

const shippingAddress = ref('');
const loading = ref(false);
const error = ref('');
const success = ref(false);

const placeOrder = async () => {
  loading.value = true;
  error.value = '';
  try {
    await api.post('/orders', { shipping_address: shippingAddress.value });
    success.value = true;
    await cart.fetchCart();
  } catch (e) {
    error.value = e.response?.data?.error || 'Erreur lors de la commande';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.checkout {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}
.summary {
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
}
.form-group {
  margin-bottom: 1rem;
}
.form-group label {
  display: block;
  margin-bottom: 0.5rem;
}
.form-group textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  min-height: 100px;
}
button {
  width: 100%;
  padding: 1rem;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.error {
  color: red;
  margin-top: 1rem;
}
.success {
  text-align: center;
  padding: 2rem;
}
.success p {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}
.success a {
  display: inline-block;
  padding: 1rem 2rem;
  background: #2ecc71;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}
</style>