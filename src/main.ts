import { createApp } from 'vue'
import { plugin } from '@formkit/vue'
import { createPinia } from 'pinia'
import { createMetaManager } from 'vue-meta'
import config from '../formkit.config.ts'

import App from './App.vue'
import router from './router'
import './style.css'
import 'iconify-icon'
import { ApiMainBaseService } from './services'
import axios from 'axios'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createMetaManager())

const authStore = useAuthStore()

ApiMainBaseService.init(
  async () => {
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken) throw new Error('No refresh token')

    const res = await axios.post(`${import.meta.env.VITE_API_MAIN_BASE_URL}/auth/refresh`, {
      refreshToken
    });

    localStorage.setItem('accessToken', res.data.accessToken)
    localStorage.setItem('refreshToken', res.data.refreshToken)
  },
  () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')

    if (router.currentRoute.value.name !== '/login') {
      authStore.logout();
    }
  }
);
app.use(plugin, config)
app.mount('#app')

