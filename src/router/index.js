import { createRouter, createWebHistory } from 'vue-router';
import Index from '../views/Index.vue';
import Detail from '../views/Detail.vue';
import Favorite from '../views/Favorite.vue';

const routes = [
  { path: '/', component: Index },
  { 
    path: '/detail/:id',       // مسیر داینامیک با پارامتر id
    component: Detail,
    props: true                // id به عنوان prop به Detail فرستاده می‌شود
  },
  { path: '/favorite', component: Favorite },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
