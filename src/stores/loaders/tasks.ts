import { taskService } from "@/modules"
import type { TTaskEntity } from "@/modules/task/types/task-entity.type"
import { useMemoize } from "@vueuse/core"

export const useTaskStore = defineStore('task-store', () => {
  const tasks = ref<TTaskEntity[] | null>(null)
  const task = ref<TTaskEntity | null>(null)
  // Кешуємо результат запиту
  const loadTasks = useMemoize(async (key: string) => {
    try {
      return await taskService.getAll()
    } catch (error) {
      // Очищуємо кеш, якщо запит не вдався, щоб наступна спроба була реальною
      loadTasks.clear()
      throw error
    }
  })
  const loadTask = useMemoize(async (id: string) => {
    try {
      return await taskService.getById(id)
    } catch (error) {
      // Очищуємо кеш, якщо запит не вдався, щоб наступна спроба була реальною
      loadTask.clear()
      throw error
    }
  })

  interface ValidateCacheParams {
    ref: typeof tasks | typeof task
    query: (arg?: any) => Promise<any>
    key: string
    loaderFn: typeof loadTasks | typeof loadTask
  }
  const validateCache = ({ ref, query, key, loaderFn }: ValidateCacheParams) => {
    if (ref.value) {
      // const finalQuery = typeof query === 'function' ? query(key) : query
      query()
        .then((data) => {
          if (!data) return
          const currentDataStr = JSON.stringify(ref.value)
          const newDataStr = JSON.stringify(data)

          if (currentDataStr !== newDataStr) {
            loaderFn.delete(key)
            ref.value = data
          }
        })
        .catch((error) => taskService.processError(error))
    }
  }
  const getTasks = async () => {
    const data = await loadTasks('tasks')
    if (data) tasks.value = data
    validateCache({
      ref: tasks,
      query: () => taskService.getAll(),
      key: 'tasks',
      loaderFn: loadTasks
    })
  }

  const getTask = async (id: string) => {
    const data = await loadTask(id)
    if (data) task.value = data
    validateCache({
      ref: task,
      query: () => taskService.getById(id),
      key: id,
      loaderFn: loadTask
    })
  }

  const updateTask = async () => {
    if (!task.value) return
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, projects, ...taskProperties } = task.value
    await taskService.update(taskProperties, task.value.id)
  }

  const deleteTask = async () => {
    if (!task.value) return
    await taskService.delete(task.value.id)
  }


  return { tasks, getTasks, getTask, updateTask, deleteTask, task }

})
