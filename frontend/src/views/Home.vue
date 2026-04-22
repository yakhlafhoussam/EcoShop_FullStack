<template>
  <div class="home" :class="{ 'dark-mode': isDarkMode }">
    <!-- Theme Toggle Button -->
    <button class="theme-toggle" @click="toggleTheme" aria-label="Toggle theme">
      <i :class="isDarkMode ? 'fas fa-sun' : 'fas fa-moon'"></i>
    </button>

    <!-- Rest of your template remains the same -->
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="badge">
          <i class="fas fa-leaf"></i>
          <span>Éco-responsable</span>
        </div>
        <h1 class="hero-title">
          Bienvenue sur <span class="brand">HYKshop</span>
        </h1>
        <p class="hero-subtitle">
          Votre boutique écologique pour un quotidien plus responsable
        </p>
        <div class="hero-buttons">
          <router-link to="/produits" class="btn btn-primary">
            <i class="fas fa-shopping-bag"></i>
            Découvrir les produits
          </router-link>
          <router-link to="/a-propos" class="btn btn-secondary">
            <i class="fas fa-seedling"></i>
            Notre histoire
          </router-link>
        </div>
      </div>
      <div class="hero-image">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
        <i class="fas fa-store eco-icon"></i>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <h2 class="section-title">Pourquoi choisir HYKshop ?</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-recycle"></i>
            </div>
            <h3>100% Écologique</h3>
            <p>Produits respectueux de l'environnement et emballages recyclés</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-truck-fast"></i>
            </div>
            <h3>Livraison Carbone Neutre</h3>
            <p>Nous compensons chaque livraison pour un impact zéro</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-hand-holding-heart"></i>
            </div>
            <h3>Commerce Équitable</h3>
            <p>Partenariats directs avec des producteurs locaux</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <i class="fas fa-award"></i>
            </div>
            <h3>Certifié Bio</h3>
            <p>Tous nos produits sont certifiés par des organismes indépendants</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Preview -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title">Nos catégories éco-responsables</h2>
        <div class="categories-grid">
          <router-link to="/produits?categorie=maison" class="category-card">
            <div class="category-icon">
              <i class="fas fa-home"></i>
            </div>
            <h3>Maison durable</h3>
            <p>Entretien zéro déchet</p>
          </router-link>
          <router-link to="/produits?categorie=beaute" class="category-card">
            <div class="category-icon">
              <i class="fas fa-spa"></i>
            </div>
            <h3>Beauté naturelle</h3>
            <p>Cosmétiques bio</p>
          </router-link>
          <router-link to="/produits?categorie=alimentation" class="category-card">
            <div class="category-icon">
              <i class="fas fa-apple-alt"></i>
            </div>
            <h3>Épicerie fine</h3>
            <p>Produits locaux & bio</p>
          </router-link>
          <router-link to="/produits?categorie=accessoires" class="category-card">
            <div class="category-icon">
              <i class="fas fa-leaf"></i>
            </div>
            <h3>Accessoires éco</h3>
            <p>Alternatives durables</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <i class="fas fa-smile-wink"></i>
            <div class="stat-number" data-count="5000">0</div>
            <p>Clients satisfaits</p>
          </div>
          <div class="stat-item">
            <i class="fas fa-tree"></i>
            <div class="stat-number" data-count="15000">0</div>
            <p>Arbres plantés</p>
          </div>
          <div class="stat-item">
            <i class="fas fa-box-open"></i>
            <div class="stat-number" data-count="25000">0</div>
            <p>Produits vendus</p>
          </div>
          <div class="stat-item">
            <i class="fas fa-star"></i>
            <div class="stat-number" data-count="4.9">0</div>
            <p>Note moyenne</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials">
      <div class="container">
        <h2 class="section-title">Ce qu'ils disent de nous</h2>
        <div class="testimonials-grid">
          <div class="testimonial-card">
            <i class="fas fa-quote-left"></i>
            <p>Une boutique exceptionnelle ! Les produits sont de qualité et l'engagement écologique est réel.</p>
            <div class="testimonial-author">
              <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="Client">
              <div>
                <h4>Sophie Martin</h4>
                <div class="rating">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                </div>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <i class="fas fa-quote-left"></i>
            <p>Je recommande vivement ! Livraison rapide et emballages 100% recyclables. Bravo !</p>
            <div class="testimonial-author">
              <img src="https://randomuser.me/api/portraits/men/2.jpg" alt="Client">
              <div>
                <h4>Thomas Bernard</h4>
                <div class="rating">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                </div>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <i class="fas fa-quote-left"></i>
            <p>Enfin une boutique qui allie style, qualité et respect de l'environnement. Parfait !</p>
            <div class="testimonial-author">
              <img src="https://randomuser.me/api/portraits/women/3.jpg" alt="Client">
              <div>
                <h4>Julie Dubois</h4>
                <div class="rating">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star-half-alt"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="cta-banner">
      <div class="cta-content">
        <h2>Prêt à faire la différence ?</h2>
        <p>Rejoignez une communauté de consommateurs engagés pour la planète</p>
        <router-link to="/produits" class="btn btn-primary btn-large">
          <i class="fas fa-shopping-cart"></i>
          Commander maintenant
        </router-link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <h3><span class="brand">HYKshop</span></h3>
          <p>Votre boutique écologique depuis 2024</p>
          <div class="social-links">
            <a href="https://github.com/yakhlafhoussam" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i class="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/houssam-yakhlaf-0b3677319/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i class="fab fa-linkedin-in"></i>
            </a>
            <a href="https://yakhlafhoussam.github.io/Portfolio/" target="_blank" rel="noopener noreferrer" aria-label="Portfolio">
              <i class="fas fa-briefcase"></i>
            </a>
          </div>
        </div>
        <div class="footer-links">
          <h4>Liens rapides</h4>
          <router-link to="/produits">Produits</router-link>
          <router-link to="/a-propos">À propos</router-link>
          <router-link to="/contact">Contact</router-link>
          <router-link to="/blog">Blog</router-link>
        </div>
        <div class="footer-links">
          <h4>Informations</h4>
          <router-link to="/livraison">Livraison</router-link>
          <router-link to="/retours">Retours</router-link>
          <router-link to="/cgv">CGV</router-link>
          <router-link to="/confidentialite">Confidentialité</router-link>
        </div>
        <div class="footer-contact">
          <h4>Contactez-nous</h4>
          <div class="contact-info">
            <i class="fas fa-envelope"></i>
            <a href="mailto:yakhlafhoussam@gmail.com">yakhlafhoussam@gmail.com</a>
          </div>
          <div class="contact-info">
            <i class="fab fa-github"></i>
            <a href="https://github.com/yakhlafhoussam" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <div class="contact-info">
            <i class="fab fa-linkedin"></i>
            <a href="https://www.linkedin.com/in/houssam-yakhlaf-0b3677319/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div class="contact-info">
            <i class="fas fa-globe"></i>
            <a href="https://yakhlafhoussam.github.io/Portfolio/" target="_blank" rel="noopener noreferrer">Portfolio</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 HYKshop - Tous droits réservés | Développé par Houssam Yakhlaf</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

// Theme management
const isDarkMode = ref(false);

// Load saved theme preference
onMounted(() => {
  const savedTheme = localStorage.getItem('hykshop-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    isDarkMode.value = savedTheme === 'dark';
  } else if (prefersDark) {
    isDarkMode.value = true;
  }
  
  // Apply theme to body instead of root
  applyTheme();
  animateNumbers();
});

// Watch for theme changes
watch(isDarkMode, () => {
  applyTheme();
  localStorage.setItem('hykshop-theme', isDarkMode.value ? 'dark' : 'light');
});

const applyTheme = () => {
  // Apply classes to body for global styles
  if (isDarkMode.value) {
    document.body.classList.add('global-dark');
    document.body.classList.remove('global-light');
  } else {
    document.body.classList.add('global-light');
    document.body.classList.remove('global-dark');
  }
};

const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value;
};

// Animated counter for stats
const animateNumbers = () => {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseFloat(stat.getAttribute('data-count'));
    let current = 0;
    const increment = target / 50;
    const updateNumber = () => {
      if (current < target) {
        current += increment;
        if (target % 1 !== 0) {
          stat.textContent = current.toFixed(1);
        } else {
          stat.textContent = Math.floor(current);
        }
        setTimeout(updateNumber, 20);
      } else {
        stat.textContent = target;
      }
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateNumber();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(stat);
  });
};
</script>

<style scoped>
/* Reset - 100% width and height */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Light mode variables (default) */
.home {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --text-primary: #1e2f2c;
  --text-secondary: #6c7a76;
  --accent-green: #2ecc71;
  --accent-dark: #27ae60;
  --border-light: #e0e8e0;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);
}

/* Dark mode variables - applied when dark-mode class is on .home */
.home.dark-mode {
  --bg-primary: #1a1a2e;
  --bg-secondary: #16213e;
  --text-primary: #e0e0e0;
  --text-secondary: #a0a0a0;
  --border-light: #2a2a4a;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.3);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.4);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.5);
}

/* Base styles - 100% width and height */
.home {
  width: 100%;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease;
  overflow-x: hidden;
}

/* Theme Toggle Button */
.theme-toggle {
  position: fixed;
  top: 80px;
  right: 20px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 2px solid var(--accent-green);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
}

.theme-toggle i {
  font-size: 20px;
  color: var(--accent-green);
  transition: transform 0.3s ease;
}

.theme-toggle:hover {
  transform: scale(1.1);
  background: var(--accent-green);
}

.theme-toggle:hover i {
  color: white;
}

/* Hero Section - 100% width */
.hero {
  width: 100%;
  min-height: 90vh;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8%;
  position: relative;
  overflow: hidden;
}

.hero-content {
  flex: 1;
  z-index: 2;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(46, 204, 113, 0.15);
  padding: 8px 16px;
  border-radius: 40px;
  margin-bottom: 24px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent-green);
}

.badge i {
  font-size: 14px;
}

.hero-title {
  font-size: 52px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 20px;
  color: var(--text-primary);
}

.brand {
  background: linear-gradient(135deg, var(--accent-green), var(--accent-dark));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 18px;
  color: var(--text-secondary);
  margin-bottom: 32px;
  line-height: 1.6;
  max-width: 500px;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 16px;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: var(--accent-green);
  color: white;
  box-shadow: 0 4px 12px rgba(46, 204, 113, 0.3);
}

.btn-primary:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(46, 204, 113, 0.4);
}

.btn-secondary {
  background: transparent;
  color: var(--accent-green);
  border: 2px solid var(--accent-green);
}

.btn-secondary:hover {
  background: rgba(46, 204, 113, 0.1);
  transform: translateY(-2px);
}

.btn-large {
  padding: 16px 36px;
  font-size: 18px;
}

.hero-image {
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.eco-icon {
  font-size: 180px;
  color: var(--accent-green);
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
  animation: float 6s ease-in-out infinite;
  z-index: 2;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(46, 204, 113, 0.1);
  animation: float 8s ease-in-out infinite;
}

.shape-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 0;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  bottom: 10%;
  right: 0;
  animation-delay: 2s;
  background: rgba(46, 204, 113, 0.08);
}

.shape-3 {
  width: 100px;
  height: 100px;
  top: 50%;
  right: 20%;
  animation-delay: 4s;
  background: rgba(46, 204, 113, 0.12);
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Features Section - 100% width */
.features {
  width: 100%;
  padding: 80px 8%;
  background: var(--bg-primary);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.section-title {
  text-align: center;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 48px;
  color: var(--text-primary);
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: var(--accent-green);
  margin: 16px auto 0;
  border-radius: 2px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  width: 100%;
}

.feature-card {
  text-align: center;
  padding: 32px 24px;
  border-radius: 20px;
  background: var(--bg-secondary);
  transition: all 0.3s ease;
  border: 1px solid var(--border-light);
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-green);
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: rgba(46, 204, 113, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.feature-icon i {
  font-size: 32px;
  color: var(--accent-green);
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.feature-card p {
  color: var(--text-secondary);
  line-height: 1.5;
  font-size: 14px;
}

/* Categories Section - 100% width */
.categories {
  width: 100%;
  padding: 80px 8%;
  background: var(--bg-secondary);
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  width: 100%;
}

.category-card {
  background: var(--bg-primary);
  padding: 32px 24px;
  text-align: center;
  border-radius: 16px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid var(--border-light);
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-green);
}

.category-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--accent-green), var(--accent-dark));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.category-icon i {
  font-size: 28px;
  color: white;
}

.category-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.category-card p {
  font-size: 13px;
  color: var(--text-secondary);
}

/* Stats Section - 100% width */
.stats {
  width: 100%;
  padding: 80px 8%;
  background: linear-gradient(135deg, var(--accent-green), var(--accent-dark));
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  text-align: center;
  width: 100%;
}

.stat-item i {
  font-size: 48px;
  color: white;
  margin-bottom: 16px;
}

.stat-number {
  font-size: 48px;
  font-weight: 800;
  color: white;
  margin-bottom: 8px;
}

.stat-item p {
  font-size: 16px;
  color: rgba(255,255,255,0.9);
  font-weight: 500;
}

/* Testimonials Section - 100% width */
.testimonials {
  width: 100%;
  padding: 80px 8%;
  background: var(--bg-primary);
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  width: 100%;
}

.testimonial-card {
  background: var(--bg-secondary);
  padding: 32px;
  border-radius: 20px;
  border: 1px solid var(--border-light);
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.testimonial-card i.fa-quote-left {
  font-size: 32px;
  color: var(--accent-green);
  opacity: 0.5;
  margin-bottom: 16px;
  display: block;
}

.testimonial-card p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-author img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.testimonial-author h4 {
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.rating i {
  color: #fbbf24;
  font-size: 12px;
}

/* CTA Banner - 100% width */
.cta-banner {
  width: 100%;
  background: linear-gradient(135deg, var(--bg-secondary), var(--bg-primary));
  padding: 80px 20px;
  text-align: center;
  border-top: 1px solid var(--border-light);
  border-bottom: 1px solid var(--border-light);
}

.cta-content h2 {
  font-size: 36px;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.cta-content p {
  font-size: 18px;
  margin-bottom: 32px;
  color: var(--text-secondary);
}

/* Footer - 100% width */
.footer {
  width: 100%;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  padding: 60px 8% 20px;
  border-top: 1px solid var(--border-light);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
  width: 100%;
}

.footer-brand h3 {
  font-size: 24px;
  margin-bottom: 12px;
}

.footer-brand p {
  font-size: 14px;
  margin-bottom: 20px;
}

.social-links {
  display: flex;
  gap: 16px;
}

.social-links a {
  color: var(--text-secondary);
  transition: color 0.3s;
  font-size: 18px;
}

.social-links a:hover {
  color: var(--accent-green);
}

.footer-links h4,
.footer-contact h4 {
  color: var(--text-primary);
  margin-bottom: 16px;
  font-size: 16px;
}

.footer-links a {
  display: block;
  color: var(--text-secondary);
  text-decoration: none;
  margin-bottom: 10px;
  font-size: 14px;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--accent-green);
}

.contact-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.contact-info i {
  width: 20px;
  font-size: 14px;
  color: var(--accent-green);
}

.contact-info a {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.contact-info a:hover {
  color: var(--accent-green);
}

.footer-bottom {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid var(--border-light);
  font-size: 13px;
}

/* Responsive Design */
@media (max-width: 968px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 60px 5%;
  }
  
  .hero-content {
    text-align: center;
  }
  
  .hero-subtitle {
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-buttons {
    justify-content: center;
  }
  
  .hero-title {
    font-size: 40px;
  }
  
  .eco-icon {
    font-size: 120px;
    margin-top: 40px;
  }
  
  .section-title {
    font-size: 28px;
  }
  
  .stats-grid {
    gap: 30px;
  }
  
  .stat-number {
    font-size: 36px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .social-links {
    justify-content: center;
  }
  
  .contact-info {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 32px;
  }
  
  .btn {
    padding: 12px 24px;
    font-size: 14px;
  }
  
  .feature-card {
    padding: 24px 16px;
  }
  
  .category-card {
    padding: 24px 16px;
  }
  
  .cta-content h2 {
    font-size: 28px;
  }
  
  .theme-toggle {
    top: 70px;
    width: 40px;
    height: 40px;
  }
}
</style>