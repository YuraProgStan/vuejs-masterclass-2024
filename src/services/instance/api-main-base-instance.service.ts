import axios, { AxiosError, type AxiosResponse } from 'axios';
import { apiConfig } from '@/config';
import { ACCESS_TOKEN_KEY, EHttpCode } from '@/constants';
import { authService } from '@modules/index';
import type { TResponseError } from '@/types';

const apiMainInstance = axios.create({
  baseURL: apiConfig.apiMainBasePath,
  withCredentials: true,
});

apiMainInstance.interceptors.request.use((config) => {
  // config.headers.Authorization = `Bearer ${localStorage.getItem(ACCESS_TOKEN_KEY)}`;
  config.headers['Accept-Language'] = `ua`;
  return config;
});

apiMainInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest: any = error.config;
    const errCode = error.response?.status;
    const data = error.response?.data as TResponseError;

    if (
      errCode === EHttpCode.UNAUTHORIZED &&
      data?.error === 'ACCESS_TOKEN_EXPIRED_OR_INVALID' &&
      !originalRequest._isRetry
    ) {
      originalRequest._isRetry = true;
      try {
        // await authService.refreshToken();
        return apiMainInstance(originalRequest);
      } catch (error) {
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);

export { apiMainInstance };
