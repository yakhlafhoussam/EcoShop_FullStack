<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <!-- Header -->
        <div class="auth-header">
          <div class="auth-icon">
            <i class="fas fa-leaf"></i>
          </div>
          <h2>Bienvenue sur EcoShop</h2>
          <p>Connectez-vous à votre compte</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label>
              <i class="fas fa-envelope"></i>
              Email
            </label>
            <input 
              v-model="email" 
              type="email" 
              required 
              placeholder="exemple@email.com"
              :class="{ 'error-input': error }"
            />
          </div>

          <div class="form-group">
            <label>
              <i class="fas fa-lock"></i>
              Mot de passe
            </label>
            <div class="password-input">
              <input 
                v-model="password" 
                :type="showPassword ? 'text' : 'password'" 
                required 
                placeholder="Votre mot de passe"
                :class="{ 'error-input': error }"
              />
              <button type="button" class="toggle-password" @click="showPassword = !showPassword">
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
          </div>

          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="rememberMe">
              <span>Se souvenir de moi</span>
            </label>
            <router-link to="/forgot-password" class="forgot-link">
              Mot de passe oublié ?
            </router-link>
          </div>

          <button type="submit" class="btn-login" :disabled="loading">
            <i v-if="loading" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-sign-in-alt"></i>
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
          </button>

          <div v-if="error" class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            {{ error }}
          </div>
        </form>

        <!-- Footer -->
        <div class="auth-footer">
          <p>Pas encore de compte ?</p>
          <router-link to="/register" class="register-link">
            S'inscrire gratuitement
            <i class="fas fa-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const showPassword = ref(false);
const rememberMe = ref(false);
const router = useRouter();
const auth = useAuthStore();

const handleLogin = async () => {
  loading.value = true;
  error.value = '';
  
  try {
    await auth.login(email.value, password.value);
    
    // Save remember me preference
    if (rememberMe.value) {
      localStorage.setItem('rememberEmail', email.value);
    } else {
      localStorage.removeItem('rememberEmail');
    }
    
    router.push('/');
  } catch (e) {
    error.value = e.response?.data?.message || 'Email ou mot de passe incorrect';
  } finally {
    loading.value = false;
  }
};

// Demo credentials for testing
const fillDemoUser = () => {
  email.value = 'user@easycoloc.com';
  password.value = 'user123';
  error.value = '';
};

const fillDemoAdmin = () => {
  email.value = 'admin@easycoloc.com';
  password.value = 'admin123';
  error.value = '';
};

// Load remembered email on mount
if (localStorage.getItem('rememberEmail')) {
  email.value = localStorage.getItem('rememberEmail');
  rememberMe.value = true;
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.auth-page {
  width: 100%;
  min-height: calc(100vh - 73px);
  background: linear-gradient(135deg, #f8f9f2 0%, #e8f0e6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.dark-mode .auth-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.auth-container {
  width: 100%;
  max-width: 480px;
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.auth-card {
  background: white;
  border-radius: 24px;
  padding: 2.5rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.dark-mode .auth-card {
  background: #1e2a2e;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

/* Header */
.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.auth-icon i {
  font-size: 2rem;
  color: white;
}

.auth-header h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e2f2c;
  margin-bottom: 0.5rem;
}

.dark-mode .auth-header h2 {
  color: #e0e0e0;
}

.auth-header p {
  color: #6c7a76;
  font-size: 0.95rem;
}

.dark-mode .auth-header p {
  color: #a0a0a0;
}

/* Form */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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
  font-size: 0.9rem;
}

.form-group input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e8e0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
  font-family: inherit;
}

.dark-mode .form-group input {
  background: #2a2a4a;
  border-color: #3a3a5a;
  color: #e0e0e0;
}

.form-group input:focus {
  outline: none;
  border-color: #2ecc71;
  box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.1);
}

.form-group input.error-input {
  border-color: #e74c3c;
}

/* Password input with toggle */
.password-input {
  position: relative;
}

.password-input input {
  padding-right: 3rem;
}

.toggle-password {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #6c7a76;
  padding: 0;
  width: auto;
}

.toggle-password:hover {
  color: #2ecc71;
  background: none;
}

.dark-mode .toggle-password {
  color: #a0a0a0;
}

/* Form Options */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  color: #6c7a76;
}

.dark-mode .checkbox-label {
  color: #a0a0a0;
}

.checkbox-label input {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #2ecc71;
}

.forgot-link {
  color: #2ecc71;
  text-decoration: none;
  transition: color 0.3s;
}

.forgot-link:hover {
  color: #27ae60;
  text-decoration: underline;
}

/* Login Button */
.btn-login {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(46, 204, 113, 0.3);
}

.btn-login:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Error Message */
.error-message {
  background: rgba(231, 76, 60, 0.1);
  border-left: 3px solid #e74c3c;
  padding: 0.8rem;
  border-radius: 8px;
  color: #e74c3c;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Footer */
.auth-footer {
  text-align: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e0e8e0;
}

.dark-mode .auth-footer {
  border-top-color: #2a2a4a;
}

.auth-footer p {
  color: #6c7a76;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.dark-mode .auth-footer p {
  color: #a0a0a0;
}

.register-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #2ecc71;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.register-link:hover {
  gap: 0.8rem;
  color: #27ae60;
}

/* Demo Credentials */
.demo-credentials {
  margin-top: 1.5rem;
  padding-top: 1rem;
  text-align: center;
}

.demo-credentials p {
  font-size: 0.75rem;
  color: #f39c12;
  margin-bottom: 0.5rem;
}

.demo-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.demo-btn {
  background: rgba(46, 204, 113, 0.1);
  border: 1px solid #2ecc71;
  color: #2ecc71;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
  width: auto;
}

.demo-btn:hover {
  background: #2ecc71;
  color: white;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .auth-card {
    padding: 1.8rem;
  }
  
  .auth-header h2 {
    font-size: 1.5rem;
  }
  
  .auth-icon {
    width: 60px;
    height: 60px;
  }
  
  .auth-icon i {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .auth-page {
    padding: 1rem;
  }
  
  .auth-card {
    padding: 1.5rem;
  }
  
  .form-options {
    flex-direction: column;
    gap: 0.8rem;
    align-items: flex-start;
  }
}
</style>