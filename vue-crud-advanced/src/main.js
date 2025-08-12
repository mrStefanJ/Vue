import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@/assets/tailwind.css'
import 'vue3-toastify/dist/index.css'

const app = createApp(App);

app.use(router).mount('#app')
