import { createRouter, createWebHistory } from 'vue-router'
import ItemList from '@/views/ItemList.vue'

const routes = [
  { path: '/', name: 'Home', component: ItemList },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
