import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
/* Import your CSS files from assets */
import './assets/input.css';
import './assets/output.css';
import './assets/style.css';

createApp(App).use(router).mount('#app');
