import { EApiMainRoutePath } from '@/constants'
import type { TProjectEntity } from '../types/project-entity.type'
import { ApiMainBaseService } from '@/services'

class ProjectService extends ApiMainBaseService {
  constructor() {
    super()
  }


  async getAll(): Promise<TProjectEntity[]> {
    const res = await this.api.get<TProjectEntity[]>(EApiMainRoutePath.PROJECTS)
    return res.data
  }

  async getBySlug(slug: string): Promise<TProjectEntity> {
    const res = await this.api.get<TProjectEntity>(`${EApiMainRoutePath.PROJECTS}/${slug}`)
    return res.data
  }

  async update(value: Omit<TProjectEntity, 'tasks' | 'id'>, id: string): Promise<boolean> {
    const res = await this.api.put<boolean>(`${EApiMainRoutePath.PROJECTS}/${id}`, value)
    return res.data
  }
}

export const projectService = new ProjectService()
