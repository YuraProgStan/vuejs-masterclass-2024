import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { EApiMainRoutePath } from '@/constants'
import type { TProjectEntity } from '../types/project-entity.type'

class ProjectService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_MAIN_BASE_URL,
    })
  }

  async getAll(): Promise<TProjectEntity[]> {
    const res = await this.api.get<TProjectEntity[]>(EApiMainRoutePath.PROJECTS)
    return res.data
  }

   async getById(slug: string): Promise<TProjectEntity> {
    const res = await this.api.get<TProjectEntity>( `${EApiMainRoutePath.PROJECTS}/${slug}`)
    return res.data
  }
}

export const projectService = new ProjectService()
