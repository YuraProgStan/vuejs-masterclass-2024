import axios, { AxiosError, type AxiosInstance } from 'axios'

export class ApiMainBaseService {
  // Використовуємо статику для спільного інстансу
  private static _axiosInstance: AxiosInstance | null = null;
  private static isRefreshing = false
  private static failedQueue: { resolve: () => void; reject: (err: any) => void }[] = []

  constructor() { }

  static init(onRefresh: () => Promise<void>, onLogout: () => void) {
    if (this._axiosInstance) return;

    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_MAIN_BASE_URL,
    });

    instance.interceptors.request.use((config) => {
      const token = localStorage.getItem('accessToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    instance.interceptors.response.use(
      (res) => res,
      (err) => ApiMainBaseService.handle401Static(err, onRefresh, onLogout)
    );

    this._axiosInstance = instance;
  }
  // Геттер має повертати саме об'єкт
  protected get api(): AxiosInstance {
    const instance = ApiMainBaseService._axiosInstance;
    if (!instance) {
      // Ця помилка вискочить лише тоді, коли ви спробуєте зробити реальний await authService.login()
      console.error("AxiosInstance is NULL. Call ApiMainBaseService.init() in main.ts");
      throw new Error("API_NOT_INITIALIZED");
    }
    return instance;
  }

  private static async handle401Static(
    error: AxiosError,
    onRefresh: () => Promise<void>,
    onLogout: () => void
  ) {
    const originalRequest = error.config;

    if (originalRequest?.url?.includes('/auth/')) {
      onLogout();
      return Promise.reject(error);
    }

    if (error.response?.status !== 401 || !originalRequest) {
      return Promise.reject(error);
    }

    if (ApiMainBaseService.isRefreshing) {
      return new Promise((resolve, reject) => {
        ApiMainBaseService.failedQueue.push({ resolve, reject });
      }).then(() => {
        return ApiMainBaseService._axiosInstance!(originalRequest);
      });
    }

    ApiMainBaseService.isRefreshing = true;

    try {
      // 4. Викликаємо переданий колбек рефрешу
      await onRefresh();

      // 5. Пропускаємо чергу (успіх)
      ApiMainBaseService.processQueueStatic();

      // 6. Повторюємо оригінальний запит
      return ApiMainBaseService._axiosInstance!(originalRequest);
    } catch (err) {
      // 7. Пропускаємо чергу (помилка) та виходимо
      ApiMainBaseService.processQueueStatic(err);
      onLogout();
      return Promise.reject(err);
    } finally {
      ApiMainBaseService.isRefreshing = false;
    }
  }

  private static processQueueStatic(error: any = null) {
    ApiMainBaseService.failedQueue.forEach(p => error ? p.reject(error) : p.resolve());
    ApiMainBaseService.failedQueue = [];
  }

  private get errorStore() {
    return useErrorStore()
  }

  processError(error) {
    let message = 'Unknown error'
    let status = 0

    if (axios.isAxiosError(error)) {
      message = error.message
      status = error.response?.status ?? 0
    } else if (error instanceof Error) {
      message = error.message
    }

    this.errorStore.setError({
      error: message,
      customCode: status,
    })
  }
}
