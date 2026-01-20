import qs from 'qs';
import { EApiMainRoutePath } from '@/constants'
import type { TUserEntity } from '@/modules/auth/types/registr-entity.type'
import type { TReqProfile } from '../types/user-entity.type'
import { ApiMainBaseService } from '@/services'

class UserService extends ApiMainBaseService {
  constructor() {
    super()
  }

  async getAll(): Promise<TUserEntity[]> {
    const res = await this.api.get<TUserEntity[]>(EApiMainRoutePath.USERS)
    return res.data
  }



  async getProfile(data: TReqProfile): Promise<TUserEntity | null> {
    const res = await this.api.get<TUserEntity>(`${EApiMainRoutePath.USERS}/profile?column=${data.column}&value=${data.value}`)
    return res.data
  }


  async getProfiles(userIds: string[]): Promise<TUserEntity[]> {
    const res = await this.api.get<TUserEntity[]>(`${EApiMainRoutePath.USERS}/profiles`, {
      params: { userIds },
      paramsSerializer: params => qs.stringify(params, { indices: false, arrayFormat: 'repeat' })
    });
    return res.data;
  }
}

export const userService = new UserService()
