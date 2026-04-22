<template>
  <div class="products-page">
    <div class="products-container">
      <!-- Header -->
      <div class="products-header">
        <div class="header-content">
          <div class="header-icon">
            <i class="fas fa-leaf"></i>
          </div>
          <div>
            <h1>Nos produits écologiques</h1>
            <p>Découvrez notre sélection de produits respectueux de l'environnement</p>
          </div>
        </div>
      </div>

      <!-- Filters Bar -->
      <div class="filters-bar">
        <div class="filter-group">
          <i class="fas fa-filter"></i>
          <select v-model="selectedCategory" @change="fetchProducts" class="filter-select">
            <option value="">Toutes les catégories</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>
        
        <div class="filter-group">
          <i class="fas fa-sort"></i>
          <select v-model="sortBy" @change="fetchProducts" class="filter-select">
            <option value="name_asc">Nom (A-Z)</option>
            <option value="name_desc">Nom (Z-A)</option>
            <option value="price_asc">Prix (croissant)</option>
            <option value="price_desc">Prix (décroissant)</option>
          </select>
        </div>
        
        <div class="results-count">
          <i class="fas fa-box"></i>
          <span>{{ products.data?.length || 0 }} produits</span>
        </div>
      </div>

      <!-- Products Grid -->
      <div v-if="products.data?.length > 0" class="products-grid">
        <div v-for="product in products.data" :key="product.id" class="product-card">
          <div class="card-badge" v-if="product.stock > 0 && product.stock < 10">
            <i class="fas fa-exclamation-triangle"></i>
            Derniers exemplaires
          </div>
          <div class="card-badge out-stock" v-else-if="!product.stock">
            <i class="fas fa-times-circle"></i>
            Épuisé
          </div>
          
          <div class="card-image">
            <img :src="product.image || '/placeholder.png'" :alt="product.name" />
            <div class="image-overlay">
              <router-link :to="`/produits/${product.id}`" class="view-btn">
                <i class="fas fa-eye"></i>
              </router-link>
            </div>
          </div>
          
          <div class="card-content">
            <h3 class="product-title">{{ product.name }}</h3>
            <p class="product-description" v-if="product.description">
              {{ truncateDescription(product.description) }}
            </p>
            <div class="product-meta">
              <span class="product-price">{{ formatPrice(product.price) }} €</span>
              <span class="product-stock" :class="{ 'in-stock': product.stock > 0, 'out-stock': !product.stock }">
                <i :class="product.stock > 0 ? 'fas fa-check-circle' : 'fas fa-times-circle'"></i>
                {{ product.stock > 0 ? 'Disponible' : 'Épuisé' }}
              </span>
            </div>
            <button 
              @click="addToCart(product)" 
              :disabled="!product.stock || addingToCart === product.id"
              class="add-to-cart-btn">
              <i v-if="addingToCart === product.id" class="fas fa-spinner fa-spin"></i>
              <i v-else class="fas fa-shopping-cart"></i>
              {{ addingToCart === product.id ? 'Ajout...' : 'Ajouter au panier' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-else-if="loading" class="loading-state">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Chargement des produits...</p>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-icon">
          <i class="fas fa-box-open"></i>
        </div>
        <h3>Aucun produit trouvé</h3>
        <p>Essayez de modifier vos filtres ou revenez plus tard</p>
        <button @click="resetFilters" class="btn-reset">
          <i class="fas fa-sync-alt"></i>
          Réinitialiser les filtres
        </button>
      </div>

      <!-- Pagination -->
      <div v-if="products.last_page > 1" class="pagination">
        <button 
          @click="prevPage" 
          :disabled="products.current_page === 1"
          class="page-btn">
          <i class="fas fa-chevron-left"></i>
          Précédent
        </button>
        
        <div class="page-numbers">
          <button 
            v-for="page in visiblePages" 
            :key="page"
            @click="goToPage(page)"
            :class="['page-number', { active: page === products.current_page }]">
            {{ page }}
          </button>
        </div>
        
        <button 
          @click="nextPage" 
          :disabled="products.current_page === products.last_page"
          class="page-btn">
          Suivant
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import api from '../services/api';
import { useCartStore } from '../stores/cart';

const products = ref({ data: [], current_page: 1, last_page: 1 });
const categories = ref([]);
const selectedCategory = ref('');
const sortBy = ref('name_asc');
const loading = ref(false);
const addingToCart = ref(null);
const cart = useCartStore();

const formatPrice = (price) => {
  if (!price && price !== 0) return '0.00';
  return parseFloat(price).toFixed(2);
};

const truncateDescription = (description) => {
  if (!description) return '';
  if (description.length > 80) {
    return description.substring(0, 80) + '...';
  }
  return description;
};

const fetchProducts = async () => {
  loading.value = true;
  try {
    const params = new URLSearchParams();
    if (selectedCategory.value) params.append('category_id', selectedCategory.value);
    if (sortBy.value) params.append('sort', sortBy.value);
    params.append('page', products.value.current_page || 1);
    
    const { data } = await api.get(`/products?${params}`);
    products.value = data;
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
};

const fetchCategories = async () => {
  try {
    const { data } = await api.get('/categories');
    categories.value = data;
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const addToCart = async (product) => {
  if (!product.stock) return;
  
  addingToCart.value = product.id;
  try {
    await cart.addToCart(product.id, 1);
    
    // Show success notification (you can replace with a toast notification)
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <i class="fas fa-check-circle"></i>
      ${product.name} a été ajouté au panier !
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  } catch (error) {
    console.error('Error adding to cart:', error);
    alert('Erreur lors de l\'ajout au panier');
  } finally {
    addingToCart.value = null;
  }
};

const nextPage = () => {
  if (products.value.current_page < products.value.last_page) {
    products.value.current_page++;
    fetchProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const prevPage = () => {
  if (products.value.current_page > 1) {
    products.value.current_page--;
    fetchProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const goToPage = (page) => {
  products.value.current_page = page;
  fetchProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const resetFilters = () => {
  selectedCategory.value = '';
  sortBy.value = 'name_asc';
  products.value.current_page = 1;
  fetchProducts();
};

// Computed pages for pagination
const visiblePages = computed(() => {
  const current = products.value.current_page;
  const last = products.value.last_page;
  const delta = 2;
  const range = [];
  
  for (let i = Math.max(2, current - delta); i <= Math.min(last - 1, current + delta); i++) {
    range.push(i);
  }
  
  if (current - delta > 2) {
    range.unshift('...');
  }
  if (current + delta < last - 1) {
    range.push('...');
  }
  
  range.unshift(1);
  if (last !== 1) range.push(last);
  
  return range;
});

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.products-page {
  width: 100%;
  min-height: calc(100vh - 73px);
  background: linear-gradient(135deg, #f8f9f2 0%, #e8f0e6 100%);
  padding: 2rem;
}

.dark-mode .products-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.products-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Header */
.products-header {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .products-header {
  background: #1e2a2e;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.header-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-icon i {
  font-size: 2rem;
  color: white;
}

.products-header h1 {
  font-size: 1.8rem;
  color: #1e2f2c;
  margin-bottom: 0.25rem;
}

.dark-mode .products-header h1 {
  color: #e0e0e0;
}

.products-header p {
  color: #6c7a76;
}

.dark-mode .products-header p {
  color: #a0a0a0;
}

/* Filters Bar */
.filters-bar {
  background: white;
  border-radius: 16px;
  padding: 1rem 1.5rem;
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.dark-mode .filters-bar {
  background: #1e2a2e;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #f5f5f5;
  padding: 0.5rem 1rem;
  border-radius: 12px;
}

.dark-mode .filter-group {
  background: #2a2a4a;
}

.filter-group i {
  color: #2ecc71;
  font-size: 1rem;
}

.filter-select {
  padding: 0.5rem;
  border: none;
  background: transparent;
  font-size: 0.9rem;
  cursor: pointer;
  outline: none;
  color: #1e2f2c;
}

.dark-mode .filter-select {
  color: #e0e0e0;
}

.results-count {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c7a76;
  font-size: 0.9rem;
}

.results-count i {
  color: #2ecc71;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.product-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .product-card {
  background: #1e2a2e;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

/* Card Badge */
.card-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #f39c12;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.card-badge.out-stock {
  background: #e74c3c;
}

/* Card Image */
.card-image {
  position: relative;
  overflow: hidden;
  height: 220px;
  background: #f5f5f5;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .card-image img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .image-overlay {
  opacity: 1;
}

.view-btn {
  width: 50px;
  height: 50px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2ecc71;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.view-btn:hover {
  background: #2ecc71;
  color: white;
  transform: scale(1.1);
}

/* Card Content */
.card-content {
  padding: 1.5rem;
}

.product-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e2f2c;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.dark-mode .product-title {
  color: #e0e0e0;
}

.product-description {
  font-size: 0.85rem;
  color: #6c7a76;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.dark-mode .product-description {
  color: #a0a0a0;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
}

.product-price {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2ecc71;
}

.product-stock {
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.product-stock.in-stock {
  color: #2ecc71;
}

.product-stock.out-stock {
  color: #e74c3c;
}

/* Add to Cart Button */
.add-to-cart-btn {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.add-to-cart-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(46, 204, 113, 0.3);
}

.add-to-cart-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Loading State */
.loading-state {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 20px;
}

.dark-mode .loading-state {
  background: #1e2a2e;
}

.loading-state i {
  font-size: 3rem;
  color: #2ecc71;
  margin-bottom: 1rem;
}

.loading-state p {
  color: #6c7a76;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 20px;
}

.dark-mode .empty-state {
  background: #1e2a2e;
}

.empty-icon {
  width: 80px;
  height: 80px;
  background: rgba(46, 204, 113, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.empty-icon i {
  font-size: 2.5rem;
  color: #2ecc71;
}

.empty-state h3 {
  font-size: 1.3rem;
  color: #1e2f2c;
  margin-bottom: 0.5rem;
}

.dark-mode .empty-state h3 {
  color: #e0e0e0;
}

.empty-state p {
  color: #6c7a76;
  margin-bottom: 1.5rem;
}

.btn-reset {
  padding: 0.75rem 1.5rem;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-reset:hover {
  background: #27ae60;
  transform: translateY(-2px);
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.page-btn {
  padding: 0.6rem 1.2rem;
  background: white;
  border: 2px solid #e0e8e0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.dark-mode .page-btn {
  background: #1e2a2e;
  border-color: #2a2a4a;
  color: #e0e0e0;
}

.page-btn:hover:not(:disabled) {
  border-color: #2ecc71;
  color: #2ecc71;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
}

.page-number {
  width: 40px;
  height: 40px;
  background: white;
  border: 2px solid #e0e8e0;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.dark-mode .page-number {
  background: #1e2a2e;
  border-color: #2a2a4a;
  color: #e0e0e0;
}

.page-number:hover {
  border-color: #2ecc71;
  color: #2ecc71;
}

.page-number.active {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-color: #2ecc71;
  color: white;
}

/* Cart Notification */
.cart-notification {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #2ecc71;
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 1000;
  animation: slideIn 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .products-page {
    padding: 1rem;
  }
  
  .products-header {
    padding: 1.5rem;
  }
  
  .header-content {
    flex-direction: column;
    text-align: center;
  }
  
  .products-header h1 {
    font-size: 1.5rem;
  }
  
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-group {
    justify-content: space-between;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }
  
  .pagination {
    gap: 0.5rem;
  }
  
  .page-number {
    width: 35px;
    height: 35px;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .page-numbers {
    display: none;
  }
}
</style>