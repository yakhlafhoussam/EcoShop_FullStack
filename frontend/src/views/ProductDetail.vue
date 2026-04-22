<template>
  <div class="product-detail" v-if="product">
    <img :src="product.image || '/placeholder.png'" :alt="product.name" />
    <div class="info">
      <h1>{{ product.name }}</h1>
      <p class="category">{{ product.category?.name }}</p>
      <p class="description">{{ product.description }}</p>
      <p class="price">{{ product.price }} €</p>
      <p class="stock" :class="{ out: !product.stock }">
        {{ product.stock > 0 ? `En stock (${product.stock})` : 'Épuisé' }}
      </p>
      <div v-if="product.is_eco_friendly" class="eco-badge">Écologique</div>
      <div class="actions">
        <input v-model.number="quantity" type="number" min="1" :max="product.stock" />
        <button @click="addToCart" :disabled="!product.stock">Ajouter au panier</button>
      </div>
    </div>
  </div>
  <div v-else>Chargement...</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';
import { useCartStore } from '../stores/cart';

const route = useRoute();
const product = ref(null);
const quantity = ref(1);
const cart = useCartStore();

const fetchProduct = async () => {
  const { data } = await api.get(`/products/${route.params.id}`);
  product.value = data;
};

const addToCart = async () => {
  await cart.addToCart(product.value.id, quantity.value);
  alert('Produit ajouté au panier!');
};

onMounted(fetchProduct);
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 2rem;
}
.product-detail img {
  max-width: 100%;
  border-radius: 8px;
}
.category {
  color: #666;
}
.description {
  margin: 1rem 0;
}
.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2ecc71;
}
.stock.out {
  color: red;
}
.eco-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #2ecc71;
  color: white;
  border-radius: 4px;
  margin: 1rem 0;
}
.actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}
.actions input {
  width: 60px;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}
.actions button {
  padding: 0.5rem 1rem;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>