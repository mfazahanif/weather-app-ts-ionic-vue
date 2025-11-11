import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
// import HomePage from '../views/HomePage.vue'
import WeatherView from '@/components/WeatherView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/home',
    name: 'WeatherView',
    component: WeatherView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
