import { EApiMainRoutePath } from '@/constants'
import type { TTaskEntity } from '../types/task-entity.type'
import { ApiMainBaseService } from '@/services'
import type { TCreateNewTask } from '@/types/CreateNewForm'

class TaskService extends ApiMainBaseService {
  constructor() {
    super()
  }


  async getAll(): Promise<TTaskEntity[]> {
    const res = await this.api.get<TTaskEntity[]>(EApiMainRoutePath.TASKS)
    return res.data
  }

  async getById(id: string): Promise<TTaskEntity> {
    const res = await this.api.get<TTaskEntity>(`${EApiMainRoutePath.TASKS}/${id}`)
    return res.data
  }

  async update(value: Omit<TTaskEntity, 'id' | 'projects'>, id: string): Promise<boolean> {
    const res = await this.api.put<boolean>(`${EApiMainRoutePath.TASKS}/${id}`, value)
    return res.data
  }

  async create(data: TCreateNewTask): Promise<TTaskEntity> {
    const res = await this.api.post<TTaskEntity>(EApiMainRoutePath.TASKS, data)
    return res.data
  }

  async delete(id: string): Promise<number> {
    const res = await this.api.delete<number>(`${EApiMainRoutePath.TASKS}/${id}`)
    return res.data
  }
}

export const taskService = new TaskService()
