import { authService } from '@/modules'
import { useAuthStore } from '@/stores/auth'
import type { TLoginForm, TRegisterForm } from '@/types/AuthForm'
const authStore = useAuthStore()

export const register = async (formData: TRegisterForm) => {
  await authService.createUser({
    username: formData.username,
    fullname: `${formData.firstName} ${formData.lastName}`,
    email: formData.email,
    password: formData.password,
  })

  //   console.log('created User: ', data)
  //   authStore.setAuth(data.session)

  return true
}

export const login = async (formData: TLoginForm) => {
  try {
    const data = await authService.login({
      email: formData.email,
      password: formData.password,
    })

    authStore.setTokens(data.accessToken, data.refreshToken)

    try {
      await authStore.loadProfile()
    } catch (profileError) {
      console.error("Токени отримано, але профіль не завантажився:", profileError)
    }

    return true
  } catch (error) {
    throw error
  }
}

export const logout = async () => {
  await authStore.logout()
  return true
}
