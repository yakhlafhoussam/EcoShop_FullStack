<template>
  <div class="admin-page">
    <div class="admin-container">
      <!-- Header -->
      <div class="admin-header">
        <div class="header-content">
          <div class="header-icon">
            <i class="fas fa-leaf"></i>
          </div>
          <div>
            <h1>Administration EcoShop</h1>
            <p>Gérez vos produits, catégories et commandes</p>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <i class="fas fa-boxes"></i>
          <div class="stat-info">
            <h3>{{ products.length }}</h3>
            <p>Produits</p>
          </div>
        </div>
        <div class="stat-card">
          <i class="fas fa-tags"></i>
          <div class="stat-info">
            <h3>{{ categories.length }}</h3>
            <p>Catégories</p>
          </div>
        </div>
        <div class="stat-card">
          <i class="fas fa-shopping-cart"></i>
          <div class="stat-info">
            <h3>{{ orders.length }}</h3>
            <p>Commandes</p>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button 
          @click="tab = 'products'" 
          :class="{ active: tab === 'products' }"
          class="tab-btn">
          <i class="fas fa-box"></i>
          Produits
        </button>
        <button 
          @click="tab = 'categories'" 
          :class="{ active: tab === 'categories' }"
          class="tab-btn">
          <i class="fas fa-tags"></i>
          Catégories
        </button>
        <button 
          @click="tab = 'orders'" 
          :class="{ active: tab === 'orders' }"
          class="tab-btn">
          <i class="fas fa-shopping-cart"></i>
          Commandes
        </button>
      </div>

      <!-- Products Panel -->
      <div v-if="tab === 'products'" class="panel">
        <div class="panel-header">
          <h2>
            <i class="fas fa-plus-circle"></i>
            {{ editingProduct ? 'Modifier le produit' : 'Ajouter un produit' }}
          </h2>
        </div>
        
        <form @submit.prevent="saveProduct" class="product-form">
          <div class="form-grid">
            <div class="form-group">
              <label>
                <i class="fas fa-tag"></i>
                Nom du produit
              </label>
              <input v-model="productForm.name" placeholder="Ex: Sac réutilisable" required />
            </div>
            
            <div class="form-group">
              <label>
                <i class="fas fa-euro-sign"></i>
                Prix
              </label>
              <input v-model.number="productForm.price" type="number" step="0.01" placeholder="0.00" required />
            </div>
            
            <div class="form-group">
              <label>
                <i class="fas fa-boxes"></i>
                Stock
              </label>
              <input v-model.number="productForm.stock" type="number" placeholder="Quantité" required />
            </div>
            
            <div class="form-group">
              <label>
                <i class="fas fa-folder"></i>
                Catégorie
              </label>
              <select v-model="productForm.category_id" required>
                <option value="">Sélectionner une catégorie</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
            
            <div class="form-group full-width">
              <label>
                <i class="fas fa-align-left"></i>
                Description
              </label>
              <textarea v-model="productForm.description" placeholder="Description détaillée du produit..." rows="4" required></textarea>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="submit" class="btn-save">
              <i :class="editingProduct ? 'fas fa-pen' : 'fas fa-plus'"></i>
              {{ editingProduct ? 'Mettre à jour' : 'Créer le produit' }}
            </button>
            <button v-if="editingProduct" type="button" class="btn-cancel" @click="cancelEdit">
              <i class="fas fa-times"></i>
              Annuler
            </button>
          </div>
        </form>

        <div class="products-table-container">
          <div class="table-header">
            <h3>
              <i class="fas fa-list"></i>
              Liste des produits
            </h3>
            <div class="search-box">
              <i class="fas fa-search"></i>
              <input type="text" v-model="searchQuery" placeholder="Rechercher un produit...">
            </div>
          </div>
          
          <table class="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Catégorie</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in filteredProducts" :key="p.id">
                <td class="product-name">{{ p.name }}</td>
                <td class="price">{{ p.price }} €</td>
                <td>
                  <span :class="['stock-badge', p.stock > 0 ? 'in-stock' : 'out-stock']">
                    {{ p.stock > 0 ? `${p.stock} en stock` : 'Rupture' }}
                  </span>
                </td>
                <td>{{ getCategoryName(p.category_id) }}</td>
                <td class="actions">
                  <button @click="editProduct(p)" class="btn-edit" title="Éditer">
                    <i class="fas fa-pen"></i>
                  </button>
                  <button @click="deleteProduct(p.id)" class="btn-delete" title="Supprimer">
                    <i class="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Categories Panel -->
      <div v-if="tab === 'categories'" class="panel">
        <div class="panel-header">
          <h2>
            <i class="fas fa-plus-circle"></i>
            {{ editingCategory ? 'Modifier la catégorie' : 'Ajouter une catégorie' }}
          </h2>
        </div>
        
        <form @submit.prevent="saveCategory" class="category-form">
          <div class="form-group inline-form">
            <input v-model="categoryForm.name" placeholder="Nom de la catégorie" required />
            <button type="submit" class="btn-save">
              <i :class="editingCategory ? 'fas fa-pen' : 'fas fa-plus'"></i>
              {{ editingCategory ? 'Modifier' : 'Ajouter' }}
            </button>
            <button v-if="editingCategory" type="button" class="btn-cancel" @click="cancelEditCategory">
              <i class="fas fa-times"></i>
              Annuler
            </button>
          </div>
        </form>

        <div class="categories-grid">
          <div v-for="cat in categories" :key="cat.id" class="category-card">
            <div class="category-icon">
              <i class="fas fa-tag"></i>
            </div>
            <div class="category-info">
              <h4>{{ cat.name }}</h4>
              <p>{{ getProductCountByCategory(cat.id) }} produits</p>
            </div>
            <div class="category-actions">
              <button @click="editCategory(cat)" class="btn-edit-sm" title="Éditer">
                <i class="fas fa-pen"></i>
              </button>
              <button @click="deleteCategory(cat.id)" class="btn-delete-sm" title="Supprimer">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Orders Panel -->
      <div v-if="tab === 'orders'" class="panel">
        <div class="panel-header">
          <h2>
            <i class="fas fa-truck"></i>
            Gestion des commandes
          </h2>
        </div>
        
        <div class="orders-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID Commande</th>
                <th>Client</th>
                <th>Total</th>
                <th>Statut</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders" :key="order.id">
                <td class="order-id">#{{ order.id }}</td>
                <td>{{ order.user?.name || 'Client' }}</td>
                <td class="price">{{ order.total }} €</td>
                <td>
                  <select :value="order.status" @change="updateOrderStatus(order.id, $event.target.value)" class="status-select">
                    <option value="pending">📋 En attente</option>
                    <option value="processing">⚙️ En traitement</option>
                    <option value="shipped">🚚 Expédiée</option>
                    <option value="delivered">✅ Livrée</option>
                    <option value="cancelled">❌ Annulée</option>
                  </select>
                </td>
                <td>{{ formatDate(order.created_at) }}</td>
                <td class="actions">
                  <button @click="viewOrderDetails(order)" class="btn-view" title="Voir détails">
                    <i class="fas fa-eye"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import api from '../services/api';

const tab = ref('products');
const products = ref([]);
const categories = ref([]);
const orders = ref([]);
const editingProduct = ref(null);
const editingCategory = ref(null);
const searchQuery = ref('');

const productForm = ref({ name: '', description: '', price: '', stock: '', category_id: '' });
const categoryForm = ref({ name: '' });

// Computed
const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value;
  return products.value.filter(p => 
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const getCategoryName = (categoryId) => {
  const cat = categories.value.find(c => c.id === categoryId);
  return cat ? cat.name : 'Non catégorisé';
};

const getProductCountByCategory = (categoryId) => {
  return products.value.filter(p => p.category_id === categoryId).length;
};

const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('fr-FR');
};

const fetchData = async () => {
  try {
    const [p, c, o] = await Promise.all([
      api.get('/products'),
      api.get('/categories'),
      api.get('/orders'),
    ]);
    products.value = p.data.data || p.data || [];
    categories.value = c.data || [];
    orders.value = o.data.data || o.data || [];
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};

const saveProduct = async () => {
  try {
    if (editingProduct.value) {
      await api.put(`/products/${editingProduct.value}`, productForm.value);
    } else {
      await api.post('/products', productForm.value);
    }
    resetProductForm();
    await fetchData();
  } catch (error) {
    console.error('Error saving product:', error);
    alert('Erreur lors de la sauvegarde du produit');
  }
};

const editProduct = (p) => {
  editingProduct.value = p.id;
  productForm.value = { ...p };
};

const cancelEdit = () => {
  resetProductForm();
};

const resetProductForm = () => {
  productForm.value = { name: '', description: '', price: '', stock: '', category_id: '' };
  editingProduct.value = null;
};

const deleteProduct = async (id) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    try {
      await api.delete(`/products/${id}`);
      await fetchData();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Erreur lors de la suppression');
    }
  }
};

const saveCategory = async () => {
  try {
    if (editingCategory.value) {
      await api.put(`/categories/${editingCategory.value}`, categoryForm.value);
    } else {
      await api.post('/categories', categoryForm.value);
    }
    resetCategoryForm();
    await fetchData();
  } catch (error) {
    console.error('Error saving category:', error);
    alert('Erreur lors de la sauvegarde de la catégorie');
  }
};

const editCategory = (c) => {
  editingCategory.value = c.id;
  categoryForm.value = { name: c.name };
};

const cancelEditCategory = () => {
  resetCategoryForm();
};

const resetCategoryForm = () => {
  categoryForm.value = { name: '' };
  editingCategory.value = null;
};

const deleteCategory = async (id) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
    try {
      await api.delete(`/categories/${id}`);
      await fetchData();
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Erreur lors de la suppression');
    }
  }
};

const updateOrderStatus = async (id, status) => {
  try {
    await api.put(`/orders/${id}`, { status });
    await fetchData();
  } catch (error) {
    console.error('Error updating order:', error);
    alert('Erreur lors de la mise à jour');
  }
};

const viewOrderDetails = (order) => {
  alert(`Détails de la commande #${order.id}\nTotal: ${order.total}€\nStatut: ${order.status}`);
};

onMounted(fetchData);
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.admin-page {
  width: 100%;
  min-height: calc(100vh - 73px);
  background: linear-gradient(135deg, #f8f9f2 0%, #e8f0e6 100%);
  padding: 2rem;
}

.dark-mode .admin-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.admin-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Header */
.admin-header {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .admin-header {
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

.admin-header h1 {
  font-size: 1.8rem;
  color: #1e2f2c;
  margin-bottom: 0.25rem;
}

.dark-mode .admin-header h1 {
  color: #e0e0e0;
}

.admin-header p {
  color: #6c7a76;
}

.dark-mode .admin-header p {
  color: #a0a0a0;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
}

.dark-mode .stat-card {
  background: #1e2a2e;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-card i {
  font-size: 2.5rem;
  color: #2ecc71;
}

.stat-info h3 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e2f2c;
}

.dark-mode .stat-info h3 {
  color: #e0e0e0;
}

.stat-info p {
  color: #6c7a76;
  font-size: 0.9rem;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.tab-btn {
  padding: 0.8rem 1.8rem;
  background: white;
  border: 2px solid #e0e8e0;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  color: #4a5a56;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dark-mode .tab-btn {
  background: #1e2a2e;
  border-color: #2a2a4a;
  color: #a0a0a0;
}

.tab-btn i {
  font-size: 1rem;
}

.tab-btn.active {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-color: #2ecc71;
  color: white;
}

.tab-btn:hover:not(.active) {
  border-color: #2ecc71;
  color: #2ecc71;
}

/* Panels */
.panel {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .panel {
  background: #1e2a2e;
}

.panel-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e0e8e0;
}

.dark-mode .panel-header {
  border-bottom-color: #2a2a4a;
}

.panel-header h2 {
  color: #1e2f2c;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dark-mode .panel-header h2 {
  color: #e0e0e0;
}

.panel-header h2 i {
  color: #2ecc71;
}

/* Forms */
.product-form {
  margin-bottom: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: span 2;
}

.form-group label {
  font-weight: 600;
  color: #1e2f2c;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dark-mode .form-group label {
  color: #e0e0e0;
}

.form-group label i {
  color: #2ecc71;
}

.form-group input,
.form-group textarea,
.form-group select {
  padding: 0.8rem;
  border: 2px solid #e0e8e0;
  border-radius: 12px;
  font-size: 0.95rem;
  transition: all 0.3s;
  font-family: inherit;
}

.dark-mode .form-group input,
.dark-mode .form-group textarea,
.dark-mode .form-group select {
  background: #2a2a4a;
  border-color: #3a3a5a;
  color: #e0e0e0;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #2ecc71;
  box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.1);
}

.form-actions {
  display: flex;
  gap: 1rem;
}

.btn-save {
  padding: 0.8rem 1.8rem;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(46, 204, 113, 0.3);
}

.btn-cancel {
  padding: 0.8rem 1.8rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-cancel:hover {
  background: #c0392b;
  transform: translateY(-2px);
}

/* Search */
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.table-header h3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #1e2f2c;
}

.dark-mode .table-header h3 {
  color: #e0e0e0;
}

.search-box {
  display: flex;
  align-items: center;
  background: white;
  border: 2px solid #e0e8e0;
  border-radius: 12px;
  padding: 0.5rem 1rem;
  gap: 0.5rem;
}

.dark-mode .search-box {
  background: #2a2a4a;
  border-color: #3a3a5a;
}

.search-box i {
  color: #6c7a76;
}

.search-box input {
  border: none;
  outline: none;
  background: none;
  font-size: 0.9rem;
  min-width: 200px;
}

.dark-mode .search-box input {
  color: #e0e0e0;
}

/* Tables */
.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead th {
  text-align: left;
  padding: 1rem;
  background: #f5f5f5;
  color: #1e2f2c;
  font-weight: 600;
}

.dark-mode .data-table thead th {
  background: #2a2a4a;
  color: #e0e0e0;
}

.data-table tbody td {
  padding: 1rem;
  border-bottom: 1px solid #e0e8e0;
}

.dark-mode .data-table tbody td {
  border-bottom-color: #2a2a4a;
}

.product-name {
  font-weight: 600;
  color: #1e2f2c;
}

.dark-mode .product-name {
  color: #e0e0e0;
}

.price {
  font-weight: 600;
  color: #2ecc71;
}

.order-id {
  font-weight: 600;
  color: #2ecc71;
}

.stock-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.in-stock {
  background: rgba(46, 204, 113, 0.1);
  color: #2ecc71;
}

.out-stock {
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
}

.status-select {
  padding: 0.4rem 0.8rem;
  border: 2px solid #e0e8e0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
}

.dark-mode .status-select {
  background: #2a2a4a;
  border-color: #3a3a5a;
  color: #e0e0e0;
}

/* Action Buttons */
.actions {
  display: flex;
  gap: 0.5rem;
}

.btn-edit, .btn-delete, .btn-view {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-edit {
  background: rgba(46, 204, 113, 0.1);
  color: #2ecc71;
}

.btn-edit:hover {
  background: #2ecc71;
  color: white;
}

.btn-delete {
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
}

.btn-delete:hover {
  background: #e74c3c;
  color: white;
}

.btn-view {
  background: rgba(52, 152, 219, 0.1);
  color: #3498db;
}

.btn-view:hover {
  background: #3498db;
  color: white;
}

/* Categories Grid */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.category-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 12px;
  transition: all 0.3s;
}

.dark-mode .category-card {
  background: #2a2a4a;
}

.category-card:hover {
  transform: translateX(5px);
  background: rgba(46, 204, 113, 0.1);
}

.category-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-icon i {
  font-size: 1.5rem;
  color: white;
}

.category-info {
  flex: 1;
}

.category-info h4 {
  color: #1e2f2c;
  margin-bottom: 0.25rem;
}

.dark-mode .category-info h4 {
  color: #e0e0e0;
}

.category-info p {
  font-size: 0.8rem;
  color: #6c7a76;
}

.category-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-edit-sm, .btn-delete-sm {
  padding: 0.3rem 0.6rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-edit-sm {
  background: rgba(46, 204, 113, 0.1);
  color: #2ecc71;
}

.btn-edit-sm:hover {
  background: #2ecc71;
  color: white;
}

.btn-delete-sm {
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
}

.btn-delete-sm:hover {
  background: #e74c3c;
  color: white;
}

.inline-form {
  flex-direction: row;
  align-items: flex-end;
}

.inline-form input {
  flex: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .admin-page {
    padding: 1rem;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-group.full-width {
    grid-column: span 1;
  }
  
  .data-table {
    font-size: 0.85rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .table-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .search-box input {
    min-width: 150px;
  }
}
</style>