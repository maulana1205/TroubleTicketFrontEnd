import { createApp } from 'vue'
import { createPinia } from 'pinia'
import feather from 'feather-icons' // ✅ Import feather
import '@/assets/tailwind.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// ✅ Replace Feather icons setelah mount
feather.replace()
