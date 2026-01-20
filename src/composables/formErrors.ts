import type { TLoginForm } from '@/types/AuthForm'

type FormErrors<T> = {
    [K in keyof T]: string[]
}

export const useFormErrors = () => {
    const serverError = ref('')
    const realtimeErrors = ref<FormErrors<TLoginForm>>()

    const handleServerError = (error: any) => {
        const errorServerMessage = error.response?.data?.message
        serverError.value = errorServerMessage === 'Invalid credentials'
            ? 'Incorrect email or password'
            : errorServerMessage
    }

    const handleTLoginForm = async (formData: TLoginForm) => {
        realtimeErrors.value = {
            email: [],
            password: []
        }

        const { validateEmail, validatePassword } = await import('@/utils/formValidations')

        const emailErrors = validateEmail(formData.email)
        if (emailErrors.length) realtimeErrors.value.email = emailErrors

        const passwordErrors = validatePassword(formData.password)
        if (passwordErrors.length) realtimeErrors.value.password = passwordErrors
    }

    return {
        serverError,
        handleServerError,
        realtimeErrors,
        handleTLoginForm
    }
}
