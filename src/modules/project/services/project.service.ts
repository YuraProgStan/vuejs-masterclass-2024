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
    console.log('GET /projects =>', res.data)
    return res.data
  }

   async getById(id: string): Promise<TProjectEntity> {
    const res = await this.api.get<TProjectEntity>( `${EApiMainRoutePath.PROJECTS}/${id}`)
    console.log('GET /projects =>', res.data)
    return res.data
  }
}

export const projectService = new ProjectService()
