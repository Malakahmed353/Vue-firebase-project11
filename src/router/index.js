import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '@/firebase/config';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {name: 'Login',
    path: '/login',
    component: LoginView,
    meta: { requiresAuth: false }
    },
    {
      name: 'Register',
      path: '/register',
      component: RegisterView,
      meta: { requiresAuth: false }
    },
    {
      name: 'Home',
      path: '/home',
      component: HomeView,
      meta: { requiresAuth: true }

    },
    {
  name: 'Signin',
  path: '/signin',
  component: LoginView,
  meta: { requiresAuth: false }
},


  ], 
})

router.beforeEach((to, from, next) => {
  const user = auth.currentUser;

  if (to.meta.requiresAuth &&!user) {
    next('/login');
  } else {
    next();
  }
});
export default router
