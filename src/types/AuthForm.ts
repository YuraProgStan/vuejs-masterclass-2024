export interface TLoginForm {
  email: string
  password: string
}


export interface TRegisterForm extends TLoginForm {
  confirmPassword: string
  username: string
  firstName: string
  lastName: string
}
