<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <!-- Header -->
        <div class="auth-header">
          <div class="auth-icon">
            <i class="fas fa-leaf"></i>
          </div>
          <h2>Créer un compte</h2>
          <p>Rejoignez la communauté éco-responsable</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label>
              <i class="fas fa-user"></i>
              Nom complet
            </label>
            <input 
              v-model="name" 
              type="text" 
              required 
              placeholder="Jean Dupont"
              :class="{ 'error-input': error && !name }"
            />
          </div>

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
              :class="{ 'error-input': error && !email }"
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
                placeholder="Au moins 6 caractères"
                :class="{ 'error-input': passwordMismatch }"
              />
              <button type="button" class="toggle-password" @click="showPassword = !showPassword">
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div class="password-strength" v-if="password">
              <div class="strength-bar">
                <div class="strength-level" :class="passwordStrengthClass" :style="{ width: passwordStrengthPercent }"></div>
              </div>
              <span class="strength-text">{{ passwordStrengthText }}</span>
            </div>
          </div>

          <div class="form-group">
            <label>
              <i class="fas fa-check-circle"></i>
              Confirmer le mot de passe
            </label>
            <div class="password-input">
              <input 
                v-model="passwordConfirmation" 
                :type="showConfirmPassword ? 'text' : 'password'" 
                required 
                placeholder="Confirmez votre mot de passe"
                :class="{ 'error-input': passwordMismatch }"
              />
              <button type="button" class="toggle-password" @click="showConfirmPassword = !showConfirmPassword">
                <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div v-if="passwordMismatch" class="error-hint">
              <i class="fas fa-times-circle"></i>
              Les mots de passe ne correspondent pas
            </div>
            <div v-else-if="passwordConfirmation && !passwordMismatch" class="success-hint">
              <i class="fas fa-check-circle"></i>
              Les mots de passe correspondent
            </div>
          </div>

          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="acceptTerms" required>
              <span>J'accepte les <router-link to="/cgv">conditions générales</router-link> et la <router-link to="/confidentialite">politique de confidentialité</router-link></span>
            </label>
          </div>

          <button type="submit" class="btn-register" :disabled="loading || !acceptTerms">
            <i v-if="loading" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-user-plus"></i>
            {{ loading ? 'Inscription en cours...' : 'Créer mon compte' }}
          </button>

          <div v-if="error" class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            {{ error }}
          </div>
        </form>

        <!-- Footer -->
        <div class="auth-footer">
          <p>Déjà un compte ?</p>
          <router-link to="/login" class="login-link">
            Se connecter
            <i class="fas fa-arrow-right"></i>
          </router-link>
        </div>

        <!-- Benefits -->
        <div class="benefits">
          <div class="benefit-item">
            <i class="fas fa-gift"></i>
            <span>-10% sur votre première commande</span>
          </div>
          <div class="benefit-item">
            <i class="fas fa-truck"></i>
            <span>Livraison offerte dès 50€</span>
          </div>
          <div class="benefit-item">
            <i class="fas fa-leaf"></i>
            <span>Programme de fidélité éco</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const name = ref('');
const email = ref('');
const password = ref('');
const passwordConfirmation = ref('');
const loading = ref(false);
const error = ref('');
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const acceptTerms = ref(false);
const router = useRouter();
const auth = useAuthStore();

// Password validation
const passwordMismatch = computed(() => {
  return passwordConfirmation && password !== passwordConfirmation;
});

// Password strength calculator
const passwordStrength = computed(() => {
  let strength = 0;
  if (!password.value) return 0;
  
  if (password.value.length >= 6) strength += 1;
  if (password.value.length >= 10) strength += 1;
  if (/[A-Z]/.test(password.value)) strength += 1;
  if (/[0-9]/.test(password.value)) strength += 1;
  if (/[^A-Za-z0-9]/.test(password.value)) strength += 1;
  
  return Math.min(strength, 4);
});

const passwordStrengthPercent = computed(() => {
  return `${(passwordStrength.value / 4) * 100}%`;
});

const passwordStrengthText = computed(() => {
  const texts = ['Très faible', 'Faible', 'Moyen', 'Fort', 'Très fort'];
  return texts[passwordStrength.value];
});

const passwordStrengthClass = computed(() => {
  const classes = ['strength-0', 'strength-1', 'strength-2', 'strength-3', 'strength-4'];
  return classes[passwordStrength.value];
});

const handleRegister = async () => {
  // Validation
  if (password.value !== passwordConfirmation.value) {
    error.value = 'Les mots de passe ne correspondent pas';
    return;
  }
  
  if (password.value.length < 6) {
    error.value = 'Le mot de passe doit contenir au moins 6 caractères';
    return;
  }
  
  if (!acceptTerms.value) {
    error.value = 'Vous devez accepter les conditions générales';
    return;
  }
  
  loading.value = true;
  error.value = '';
  
  try {
    await auth.register(name.value, email.value, password.value);
    router.push('/');
  } catch (e) {
    error.value = e.response?.data?.message || 'Erreur lors de l\'inscription. Vérifiez vos informations.';
  } finally {
    loading.value = false;
  }
};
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
  max-width: 520px;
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

/* Password input */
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

/* Password strength */
.password-strength {
  margin-top: 0.5rem;
}

.strength-bar {
  height: 4px;
  background: #e0e8e0;
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.strength-level {
  height: 100%;
  transition: width 0.3s ease;
}

.strength-0 { background: #e74c3c; width: 25%; }
.strength-1 { background: #e67e22; width: 50%; }
.strength-2 { background: #f39c12; width: 75%; }
.strength-3 { background: #2ecc71; width: 100%; }
.strength-4 { background: #27ae60; width: 100%; }

.strength-text {
  font-size: 0.7rem;
  color: #6c7a76;
}

.dark-mode .strength-text {
  color: #a0a0a0;
}

/* Error and success hints */
.error-hint {
  font-size: 0.75rem;
  color: #e74c3c;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 0.3rem;
}

.success-hint {
  font-size: 0.75rem;
  color: #2ecc71;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 0.3rem;
}

/* Checkbox group */
.checkbox-group {
  flex-direction: row;
  align-items: flex-start;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
  font-weight: normal;
  font-size: 0.85rem;
  color: #6c7a76;
  line-height: 1.4;
}

.dark-mode .checkbox-label {
  color: #a0a0a0;
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  cursor: pointer;
  accent-color: #2ecc71;
}

.checkbox-label a {
  color: #2ecc71;
  text-decoration: none;
}

.checkbox-label a:hover {
  text-decoration: underline;
}

/* Register Button */
.btn-register {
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
}

.btn-register:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(46, 204, 113, 0.3);
}

.btn-register:disabled {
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

.login-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #2ecc71;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.login-link:hover {
  gap: 0.8rem;
  color: #27ae60;
}

/* Benefits */
.benefits {
  margin-top: 2rem;
  padding-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.8rem;
  color: #6c7a76;
  padding: 0.5rem;
  background: rgba(46, 204, 113, 0.05);
  border-radius: 8px;
}

.dark-mode .benefit-item {
  background: rgba(46, 204, 113, 0.1);
  color: #a0a0a0;
}

.benefit-item i {
  color: #2ecc71;
  font-size: 1rem;
  width: 20px;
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
  
  .benefit-item span {
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .auth-page {
    padding: 1rem;
  }
  
  .auth-card {
    padding: 1.5rem;
  }
  
  .checkbox-label {
    font-size: 0.75rem;
  }
}
</style>