import { createRouter, createWebHistory } from 'vue-router'

// Seitenkomponenten importieren
import Dashboard from '../components/Dashboard.vue'
import Reports from '../components/Reports.vue'
import Overview from '../components/Overview.vue'



const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/overview',
    name: 'Overview',
    component: Overview
  },
  {
    path: '/reports',
    name: 'Reports',
    component: Reports
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
