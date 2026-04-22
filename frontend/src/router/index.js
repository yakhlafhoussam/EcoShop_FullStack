import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { guest: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { guest: true },
  },
  {
    path: '/produits',
    name: 'Products',
    component: () => import('../views/Products.vue'),
  },
  {
    path: '/produits/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetail.vue'),
  },
  {
    path: '/panier',
    name: 'Cart',
    component: () => import('../views/Cart.vue'),
    meta: { auth: true },
  },
  {
    path: '/commande',
    name: 'Checkout',
    component: () => import('../views/Checkout.vue'),
    meta: { auth: true },
  },
  {
    path: '/profil',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { auth: true },
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/Admin.vue'),
    meta: { auth: true, admin: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  if (to.meta.auth && !auth.isAuthenticated) {
    return next('/login');
  }

  if (to.meta.admin && !auth.isAdmin) {
    return next('/');
  }

  if (to.meta.guest && auth.isAuthenticated) {
    return next('/');
  }

  next();
});

export default router;