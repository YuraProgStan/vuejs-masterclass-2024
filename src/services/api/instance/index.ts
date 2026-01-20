import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_MAIN_BASE_URL,
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken')
        if (token) {
            config.headers = config.headers ?? {}
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error),
)

let isLoggingOut = false
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const originalRequest = error.config

        const isAuthRequest =
            originalRequest.url.includes('/login') || originalRequest.url.includes('/logout')

        if (error.response?.status === 401 && !isAuthRequest && !isLoggingOut) {
            isLoggingOut = true
            const authStore = useAuthStore()

            authStore.logout().finally(() => {
                isLoggingOut = false
            })
        }

        return Promise.reject(error)
    })