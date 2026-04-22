<template>
  <div class="profile">
    <h1>Mon profil</h1>
    <div class="info" v-if="user">
      <p><strong>Nom:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Rôle:</strong> {{ user.role }}</p>
    </div>
    <div class="orders">
      <h2>Mes commandes</h2>
      <div v-for="order in orders" :key="order.id" class="order">
        <p>Commande #{{ order.id }} - {{ order.total }} €</p>
        <p>Status: {{ order.status }}</p>
      </div>
      <p v-if="orders.length === 0">Aucune commande</p>
    </div>
    <button @click="logout" class="logout">Déconnexion</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';

const router = useRouter();
const auth = useAuthStore();
const user = ref(auth.user);
const orders = ref([]);

const fetchOrders = async () => {
  const { data } = await api.get('/orders');
  orders.value = data.data;
};

const logout = async () => {
  await auth.logout();
  router.push('/login');
};

onMounted(fetchOrders);
</script>

<style scoped>
.profile {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}
.info {
  margin-bottom: 2rem;
}
.info p {
  margin-bottom: 0.5rem;
}
.order {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.logout {
  padding: 0.75rem 1.5rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>