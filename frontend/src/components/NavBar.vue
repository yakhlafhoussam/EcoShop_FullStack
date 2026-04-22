<template>
  <nav class="navbar" :class="{ 'dark-mode': isDarkMode }">
    <div class="nav-container">
      <router-link to="/" class="logo">
        <div class="logo-icon">
          <i class="fas fa-leaf"></i>
        </div>
        <span class="logo-text">Eco<span class="highlight">Shop</span></span>
      </router-link>
      
      <div class="nav-links">
        <router-link to="/produits" class="nav-link">
          <i class="fas fa-store"></i>
          <span>Produits</span>
        </router-link>
        <router-link v-if="auth.isAuthenticated" to="/panier" class="nav-link">
          <i class="fas fa-shopping-cart"></i>
          <span>Panier</span>
          <span v-if="cart.itemCount > 0" class="cart-badge">{{ cart.itemCount }}</span>
        </router-link>
        <router-link v-if="auth.isAuthenticated && auth.isAdmin" to="/admin" class="nav-link">
          <i class="fas fa-shield-alt"></i>
          <span>Admin</span>
        </router-link>
        <router-link v-if="auth.isAuthenticated" to="/profil" class="nav-link">
          <i class="fas fa-user"></i>
          <span>Profil</span>
        </router-link>
        <router-link v-if="!auth.isAuthenticated" to="/login" class="nav-link login-link">
          <i class="fas fa-sign-in-alt"></i>
          <span>Connexion</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';

const auth = useAuthStore();
const cart = useCartStore();
const isDarkMode = ref(false);

// Check for dark mode
onMounted(() => {
  const savedTheme = localStorage.getItem('hykshop-theme');
  isDarkMode.value = savedTheme === 'dark';
  
  // Watch for theme changes
  const observer = new MutationObserver(() => {
    const homeElement = document.querySelector('.home');
    if (homeElement) {
      isDarkMode.value = homeElement.classList.contains('dark-mode');
    }
  });
  
  observer.observe(document.body, { attributes: true, subtree: true });
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.navbar {
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

/* Dark mode navbar */
.navbar.dark-mode {
  background: rgba(26, 26, 46, 0.95);
  border-bottom-color: rgba(255, 255, 255, 0.05);
}

.nav-container {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

/* Logo Styles */
.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: translateY(-2px);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.logo-icon i {
  color: white;
  font-size: 1.2rem;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1e2f2c;
}

.highlight {
  color: #2ecc71;
}

.dark-mode .logo-text {
  color: #e0e0e0;
}

/* Navigation Links */
.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
  flex: 1;
  justify-content: flex-end;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #4a5a56;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.nav-link i {
  font-size: 1rem;
  transition: transform 0.3s ease;
}

.nav-link:hover {
  color: #2ecc71;
}

.nav-link:hover i {
  transform: translateY(-2px);
}

/* Active link indicator */
.nav-link.router-link-active {
  color: #2ecc71;
  font-weight: 600;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: #2ecc71;
  border-radius: 2px;
}

.dark-mode .nav-link {
  color: #b0b0b0;
}

.dark-mode .nav-link.router-link-active {
  color: #2ecc71;
}

/* Login link special styling */
.login-link {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  padding: 0.5rem 1.2rem;
  border-radius: 50px;
  margin-left: 0.5rem;
}

.login-link:hover {
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(46, 204, 113, 0.3);
}

.login-link.router-link-active {
  color: white;
}

.login-link.router-link-active::after {
  display: none;
}

.dark-mode .login-link {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
}

/* Cart Badge */
.cart-badge {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  background: #2ecc71;
  color: white;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: bold;
  margin-left: 0.25rem;
  min-width: 20px;
  text-align: center;
}

.dark-mode .cart-badge {
  background: #2ecc71;
  color: #1a1a2e;
}

/* Responsive Design */
@media (max-width: 968px) {
  .nav-links {
    gap: 1rem;
  }
  
  .nav-link span {
    font-size: 0.85rem;
  }
  
  .nav-container {
    padding: 0.8rem 1.5rem;
  }
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0.8rem 1rem;
  }
  
  .logo-text {
    font-size: 1.2rem;
  }
  
  .logo-icon {
    width: 32px;
    height: 32px;
  }
  
  .logo-icon i {
    font-size: 1rem;
  }
  
  .nav-links {
    gap: 0.8rem;
  }
  
  .nav-link span {
    display: none;
  }
  
  .nav-link i {
    font-size: 1.2rem;
  }
  
  .login-link {
    padding: 0.4rem 0.8rem;
  }
  
  .login-link span {
    display: inline;
  }
}

@media (max-width: 480px) {
  .logo-text {
    font-size: 1rem;
  }
  
  .nav-link i {
    font-size: 1rem;
  }
  
  .login-link {
    padding: 0.3rem 0.6rem;
  }
  
  .login-link span {
    font-size: 0.75rem;
  }
}
</style>