import { createRouter, createWebHistory } from 'vue-router'
import GuardarVehiculo from '../views/GuardarVehiculo.vue'
import VerVehiculos from '../views/VerVehiculos.vue'

const routes = [
  {
    path: '/',
    redirect: '/guardar'
  },
  {
    path: '/guardar',
    name: 'guardar',
    component: GuardarVehiculo
  },
  {
    path: '/ver',
    name: 'ver',
    component: VerVehiculos
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router

