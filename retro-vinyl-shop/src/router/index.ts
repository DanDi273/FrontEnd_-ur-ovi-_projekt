import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogView from '../views/CatalogView.vue'
import AlbumDetailView from '../views/AlbumDetailView.vue'
import CartView from '../views/CartView.vue'
import OrderView from '../views/OrderView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog', name: 'catalog', component: CatalogView },
    { path: '/album/:id', name: 'album-detail', component: AlbumDetailView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/order', name: 'order', component: OrderView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router