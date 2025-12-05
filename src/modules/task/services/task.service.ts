import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { EApiMainRoutePath } from '@/constants'
import type { TTaskEntity } from '../types/task-entity.type'

class TaskService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_MAIN_BASE_URL,
    })
  }

  async getAll(): Promise<TTaskEntity[]> {
    const res = await this.api.get<TTaskEntity[]>(EApiMainRoutePath.TASKS)
    return res.data
  }

   async getById(id: string): Promise<TTaskEntity> {
      const res = await this.api.get<TTaskEntity>( `${EApiMainRoutePath.TASKS}/${id}`)
      return res.data
    }
}

export const taskService = new TaskService()
