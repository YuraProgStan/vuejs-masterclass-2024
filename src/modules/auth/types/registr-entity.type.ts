export type TRegistrUserEntity = {
  username: string
  fullname: string
  email: string
  password: string
}

export type TUserEntity = {
  id: string
  username: string
  fullname: string
  email: string
  roles?: []
  bio?: string
  mode?: string
  avatarUrl?: string
}
