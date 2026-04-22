<template>
  <div class="cart-page">
    <div class="cart-container">
      <!-- Header -->
      <div class="cart-header">
        <div class="header-icon">
          <i class="fas fa-shopping-cart"></i>
        </div>
        <div>
          <h1>Mon panier</h1>
          <p>Vos produits éco-responsables</p>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-if="items.length === 0" class="empty-cart">
        <div class="empty-icon">
          <i class="fas fa-shopping-basket"></i>
        </div>
        <h2>Votre panier est vide</h2>
        <p>Découvrez nos produits écologiques et faites vos premiers achats</p>
        <router-link to="/produits" class="btn-shop">
          <i class="fas fa-store"></i>
          Découvrir les produits
        </router-link>
      </div>

      <!-- Cart with items -->
      <div v-else class="cart-content">
        <!-- Cart Items -->
        <div class="cart-items">
          <div class="cart-items-header">
            <div class="product-col">Produit</div>
            <div class="price-col">Prix unitaire</div>
            <div class="quantity-col">Quantité</div>
            <div class="total-col">Total</div>
            <div class="action-col"></div>
          </div>

          <div v-for="item in items" :key="item.id" class="cart-item">
            <div class="product-col">
              <img :src="item.product?.image || '/placeholder.png'" :alt="item.product?.name" class="product-image" />
              <div class="product-info">
                <h3>{{ item.product?.name }}</h3>
                <p v-if="item.product?.category" class="product-category">
                  <i class="fas fa-tag"></i>
                  {{ item.product?.category }}
                </p>
              </div>
            </div>
            
            <div class="price-col">
              <span class="price">{{ formatPrice(item.product?.price) }} €</span>
            </div>
            
            <div class="quantity-col">
              <div class="quantity-selector">
                <button @click="updateQty(item.id, item.quantity - 1)" class="qty-btn" :disabled="loading">
                  <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">{{ item.quantity }}</span>
                <button @click="updateQty(item.id, item.quantity + 1)" class="qty-btn" :disabled="loading">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
            
            <div class="total-col">
              <span class="item-total">{{ formatPrice(item.product?.price * item.quantity) }} €</span>
            </div>
            
            <div class="action-col">
              <button @click="remove(item.id)" class="remove-btn" :disabled="loading" title="Supprimer">
                <i class="fas fa-trash-alt"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="order-summary">
          <h3>
            <i class="fas fa-receipt"></i>
            Récapitulatif
          </h3>
          
          <div class="summary-row">
            <span>Sous-total</span>
            <span>{{ formatPrice(total) }} €</span>
          </div>
          
          <div class="summary-row">
            <span>Livraison</span>
            <span class="free-shipping">Offerte</span>
          </div>
          
          <div class="summary-row eco-impact">
            <span>
              <i class="fas fa-leaf"></i>
              Impact écologique
            </span>
            <span class="eco-badge">Carbone neutre</span>
          </div>
          
          <div class="summary-divider"></div>
          
          <div class="summary-row total-row">
            <span>Total</span>
            <span class="total-amount">{{ formatPrice(total) }} €</span>
          </div>
          
          <div class="eco-message">
            <i class="fas fa-tree"></i>
            <p>Pour chaque commande, nous plantons un arbre 🌱</p>
          </div>
          
          <router-link to="/commande" class="btn-checkout">
            <i class="fas fa-arrow-right"></i>
            Passer la commande
          </router-link>
          
          <router-link to="/produits" class="btn-continue">
            <i class="fas fa-shopping-bag"></i>
            Continuer mes achats
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';
import { useCartStore } from '../stores/cart';

const cart = useCartStore();
const { items } = storeToRefs(cart);
const { total } = storeToRefs(cart);
const loading = ref(false);

const formatPrice = (price) => {
  if (!price && price !== 0) return '0.00';
  return price.toFixed(2);
};

const updateQty = async (id, qty) => {
  if (qty < 1) {
    await remove(id);
  } else {
    loading.value = true;
    try {
      await cart.updateQuantity(id, qty);
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      loading.value = false;
    }
  }
};

const remove = async (id) => {
  loading.value = true;
  try {
    await cart.removeFromCart(id);
  } catch (error) {
    console.error('Error removing item:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  cart.fetchCart();
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.cart-page {
  width: 100%;
  min-height: calc(100vh - 73px);
  background: linear-gradient(135deg, #f8f9f2 0%, #e8f0e6 100%);
  padding: 2rem;
}

.dark-mode .cart-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.cart-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.cart-header {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .cart-header {
  background: #1e2a2e;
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

.cart-header h1 {
  font-size: 1.8rem;
  color: #1e2f2c;
  margin-bottom: 0.25rem;
}

.dark-mode .cart-header h1 {
  color: #e0e0e0;
}

.cart-header p {
  color: #6c7a76;
}

.dark-mode .cart-header p {
  color: #a0a0a0;
}

/* Empty Cart */
.empty-cart {
  background: white;
  border-radius: 20px;
  padding: 4rem 2rem;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .empty-cart {
  background: #1e2a2e;
}

.empty-icon {
  width: 100px;
  height: 100px;
  background: rgba(46, 204, 113, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}

.empty-icon i {
  font-size: 3rem;
  color: #2ecc71;
}

.empty-cart h2 {
  font-size: 1.5rem;
  color: #1e2f2c;
  margin-bottom: 0.5rem;
}

.dark-mode .empty-cart h2 {
  color: #e0e0e0;
}

.empty-cart p {
  color: #6c7a76;
  margin-bottom: 2rem;
}

.btn-shop {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-shop:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(46, 204, 113, 0.3);
}

/* Cart Content */
.cart-content {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2rem;
}

/* Cart Items */
.cart-items {
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .cart-items {
  background: #1e2a2e;
}

.cart-items-header {
  display: grid;
  grid-template-columns: 3fr 1fr 1.5fr 1fr 0.5fr;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e0e8e0;
  font-weight: 600;
  color: #6c7a76;
  font-size: 0.85rem;
}

.dark-mode .cart-items-header {
  border-bottom-color: #2a2a4a;
  color: #a0a0a0;
}

.cart-item {
  display: grid;
  grid-template-columns: 3fr 1fr 1.5fr 1fr 0.5fr;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid #e0e8e0;
  transition: all 0.3s;
}

.dark-mode .cart-item {
  border-bottom-color: #2a2a4a;
}

.cart-item:last-child {
  border-bottom: none;
}

/* Product Column */
.product-col {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.product-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  background: #f5f5f5;
}

.product-info h3 {
  font-size: 1rem;
  color: #1e2f2c;
  margin-bottom: 0.25rem;
}

.dark-mode .product-info h3 {
  color: #e0e0e0;
}

.product-category {
  font-size: 0.75rem;
  color: #2ecc71;
}

.product-category i {
  font-size: 0.7rem;
}

/* Price Column */
.price-col .price {
  font-weight: 600;
  color: #2ecc71;
  font-size: 1rem;
}

/* Quantity Selector */
.quantity-selector {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #f5f5f5;
  border-radius: 50px;
  padding: 0.25rem;
}

.dark-mode .quantity-selector {
  background: #2a2a4a;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dark-mode .qty-btn {
  background: #3a3a5a;
  color: #e0e0e0;
}

.qty-btn:hover:not(:disabled) {
  background: #2ecc71;
  color: white;
  transform: scale(1.05);
}

.qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity {
  min-width: 40px;
  text-align: center;
  font-weight: 600;
  color: #1e2f2c;
}

.dark-mode .quantity {
  color: #e0e0e0;
}

/* Item Total */
.item-total {
  font-weight: 700;
  color: #1e2f2c;
  font-size: 1rem;
}

.dark-mode .item-total {
  color: #e0e0e0;
}

/* Remove Button */
.remove-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e74c3c;
}

.remove-btn:hover:not(:disabled) {
  background: #e74c3c;
  color: white;
  transform: scale(1.05);
}

.remove-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Order Summary */
.order-summary {
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  position: sticky;
  top: 100px;
  height: fit-content;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dark-mode .order-summary {
  background: #1e2a2e;
}

.order-summary h3 {
  font-size: 1.2rem;
  color: #1e2f2c;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dark-mode .order-summary h3 {
  color: #e0e0e0;
}

.order-summary h3 i {
  color: #2ecc71;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  color: #6c7a76;
}

.dark-mode .summary-row {
  color: #a0a0a0;
}

.free-shipping {
  color: #2ecc71;
  font-weight: 600;
}

.eco-impact {
  background: rgba(46, 204, 113, 0.05);
  border-radius: 12px;
  padding: 0.75rem;
  margin: 0.5rem 0;
}

.eco-badge {
  background: #2ecc71;
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
}

.summary-divider {
  height: 1px;
  background: #e0e8e0;
  margin: 1rem 0;
}

.dark-mode .summary-divider {
  background: #2a2a4a;
}

.total-row {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e2f2c;
}

.dark-mode .total-row {
  color: #e0e0e0;
}

.total-amount {
  color: #2ecc71;
  font-size: 1.4rem;
}

.eco-message {
  background: linear-gradient(135deg, rgba(46, 204, 113, 0.1), rgba(39, 174, 96, 0.05));
  border-radius: 12px;
  padding: 1rem;
  margin: 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
}

.eco-message i {
  color: #2ecc71;
  font-size: 1.2rem;
}

.eco-message p {
  color: #1e2f2c;
  font-weight: 500;
}

.dark-mode .eco-message p {
  color: #e0e0e0;
}

.btn-checkout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s;
  margin-bottom: 1rem;
}

.btn-checkout:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(46, 204, 113, 0.3);
}

.btn-continue {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.8rem;
  background: transparent;
  color: #2ecc71;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 500;
  transition: all 0.3s;
  border: 2px solid #2ecc71;
}

.btn-continue:hover {
  background: rgba(46, 204, 113, 0.1);
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 968px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
  
  .cart-items-header {
    display: none;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
    gap: 1rem;
    position: relative;
    padding: 1.5rem;
  }
  
  .product-col {
    flex-direction: column;
    text-align: center;
  }
  
  .price-col,
  .quantity-col,
  .total-col,
  .action-col {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
  }
  
  .price-col::before {
    content: "Prix unitaire:";
    font-weight: 600;
    color: #6c7a76;
  }
  
  .quantity-col::before {
    content: "Quantité:";
    font-weight: 600;
    color: #6c7a76;
  }
  
  .total-col::before {
    content: "Total:";
    font-weight: 600;
    color: #6c7a76;
  }
  
  .action-col {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .cart-page {
    padding: 1rem;
  }
  
  .cart-header {
    padding: 1.5rem;
  }
  
  .cart-header h1 {
    font-size: 1.5rem;
  }
  
  .header-icon {
    width: 50px;
    height: 50px;
  }
  
  .header-icon i {
    font-size: 1.5rem;
  }
  
  .product-image {
    width: 100px;
    height: 100px;
  }
}
</style>