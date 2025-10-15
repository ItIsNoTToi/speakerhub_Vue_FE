import { createApp } from 'vue';
import './style.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

createApp(App)
    .use(router)
    .use(createPinia())
    .mount('#app');
