import axios from 'axios'
import { EApiMainRoutePath, ApiAuthRoutePath } from '@/constants'
import type { TRegistrUserEntity, TUserEntity } from '../types/registr-entity.type'
import { ApiMainBaseService, } from '@/services'
import type { TReqLoginEntity, TRespLoginEntity } from '@/modules/auth/types/login-entity.type'

class AuthService extends ApiMainBaseService {
  constructor() {
    super()
  }

  async getAll(): Promise<TUserEntity[]> {
    try {
      const res = await this.api.get<TUserEntity[]>(EApiMainRoutePath.USERS)
      return res.data
    } catch (error) {
      this.processError(error)
      throw error
    }
  }

  async createUser(data: TRegistrUserEntity): Promise<TUserEntity> {
    try {
      console.log('ApiAuthRoutePath = ', ApiAuthRoutePath)
      const res = await this.api.post<TUserEntity>(`${ApiAuthRoutePath.AUTH}/register`, data)
      return res.data
    } catch (error) {
      this.processError(error)
      throw error
    }
  }

  async login(data: TReqLoginEntity): Promise<TRespLoginEntity> {
    // Використовуємо звичайний axios, щоб уникнути перехоплення інтерцептором
    const res = await axios.post<TRespLoginEntity>(
      `${import.meta.env.VITE_API_MAIN_BASE_URL}/auth/login`,
      data
    )
    return res.data
  }

  async logout() {
    const token = localStorage.getItem('accessToken')
    try {
      // Тільки "чистий" axios. Якщо токен протух, сервер просто не розлогінить сесію,
      // але ми все одно видалимо токени локально.
      return await axios.post(
        `${import.meta.env.VITE_API_MAIN_BASE_URL}/auth/logout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (e) {
      return null;
    }
  }

  async me(): Promise<TUserEntity> {
    const res = await this.api.get(`${ApiAuthRoutePath.AUTH}/me`)
    return res.data
  }
}

export const authService = new AuthService()
