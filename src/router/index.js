import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import FormDemo from '../views/FormDemo.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/form',
    name: 'FormDemo',
    component: FormDemo
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
