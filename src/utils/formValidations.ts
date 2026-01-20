export const validateEmail = (email: string) => {
    const trimmedEmail = email.trim()
    if (!trimmedEmail) return []

    const errors = []
    const emailRegex = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/
    const isValidEmailFormat = emailRegex.test(trimmedEmail)
    if (!isValidEmailFormat) errors.push('Not allowed email format')

    /// ...
    return errors
}

export const validatePassword = (password: string) => {
    if (!password) return []

    const errors = []

    if (password.length <= 6) errors.push('Password should be more than 6 characters')
    // if (!password.includes('@')) errors.push('Password should shuld include special character')

    return errors
}