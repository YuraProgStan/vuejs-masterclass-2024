import { EApiMainRoutePath } from '@/constants';
import { apiMainInstance, ApiMainBaseService } from '@/services';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type { TRequestQuery, TResponse } from '@/types';
import type { TProjectEntity } from '../types/project-entity.type';

class ProjectService{
  apiMainInstance: AxiosInstance;

  constructor(apiMainInstance: AxiosInstance) {
    // super();
    this.apiMainInstance = apiMainInstance;
  }
const apiMainInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_MAIN_BASE_URL,
  timeout: 5000,
});
   async getAll(
    query: TRequestQuery<TProjectEntity> = {},
  ): Promise<TResponse<TProjectEntity[]>> {
    try {
      const response: AxiosResponse<TResponse<TProjectEntity[]>> =
        await this.api.get(EApiMainRoutePath.PROJECTS, {
          params: query,
        });
      return response.data;
    } catch (error) {
      // здесь можно добавить обработку ошибок
      throw error;
    }
  }
}

const projectService = new ProjectService(apiMainInstance);

export { projectService };