import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../views/Dashboard.vue'
import Tenants from '../views/Tenants.vue'
import Units from '../views/Units.vue'
import Payments from '../views/Payments.vue'

const routes = [
  {
    path: '/',
    component: Dashboard
  },
  {
    path: '/tenants',
    component: Tenants
  },
  {
    path: '/units',
    component: Units
  },
  {
    path: '/payments',
    component: Payments
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router