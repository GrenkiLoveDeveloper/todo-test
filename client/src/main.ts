import { createApp } from 'vue';
import { registerPlugins } from '@/plugins/index';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';
import '@/assets/style/main.css';

const app = createApp(App);
registerPlugins(app);

app.use(createPinia());
app.use(router);

app.mount('#app');
