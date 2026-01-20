import { authService } from '@/modules'
import type { TUserEntity } from '@/modules/auth/types/registr-entity.type'
import { defineStore, acceptHMRUpdate } from 'pinia' // Переконайтеся, що імпорти на місці
import { ref } from 'vue'
import router from '@/router'
export const useAuthStore = defineStore('auth-store', () => {
  const user = ref<TUserEntity | null>(null)
  const accessToken = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)

  // Додаємо стан для помилки
  const authError = ref<string | null>(null)

  const setTokens = (access: string, refresh: string) => {
    accessToken.value = access
    refreshToken.value = refresh
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
  }

  // Додаємо метод для встановлення помилки

  const loadProfile = async () => {
    const data = await authService.me()
    user.value = data || null
  }


  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn('Server logout failed');
    }

    // Очищуємо все синхронно і негайно
    user.value = null;
    accessToken.value = null;
    refreshToken.value = null;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    router.push('/login');
  }

  return {
    user,
    accessToken,
    refreshToken,
    authError,    // Експортуємо стан
    setTokens,
    loadProfile,
    logout,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
