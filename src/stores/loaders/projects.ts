import { projectService } from "@/modules"
import type { TProjectEntity } from "@/modules/project/types/project-entity.type"
import { useMemoize } from "@vueuse/core"

export const useProjectStore = defineStore('project-store', () => {
  const projects = ref<TProjectEntity[] | null>(null)
  const project = ref<TProjectEntity | null>(null)
  // Кешуємо результат запиту
  const loadProjects = useMemoize(async (key: string) => {
    try {
      return await projectService.getAll()
    } catch (error) {
      // Очищуємо кеш, якщо запит не вдався, щоб наступна спроба була реальною
      loadProjects.clear()
      throw error
    }
  })
  const loadProject = useMemoize(async (slug: string) => {
    try {
      return await projectService.getBySlug(slug)
    } catch (error) {
      // Очищуємо кеш, якщо запит не вдався, щоб наступна спроба була реальною
      loadProject.clear()
      throw error
    }
  })

  interface ValidateCacheParams {
    ref: typeof projects | typeof project
    query: (arg?: any) => Promise<any>
    key: string
    loaderFn: typeof loadProjects | typeof loadProject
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
        .catch((error) => projectService.processError(error))
    }
  }
  const getProjects = async () => {
    const data = await loadProjects('projects')
    if (data) projects.value = data
    validateCache({
      ref: projects,
      query: () => projectService.getAll(),
      key: 'projects',
      loaderFn: loadProjects
    })
  }

  const getProject = async (slug: string) => {
    const data = await loadProject(slug)
    if (data) project.value = data
    validateCache({
      ref: project,
      query: () => projectService.getBySlug(slug),
      key: slug,
      loaderFn: loadProject
    })
  }

  const updateProject = async () => {
    if (!project.value) return
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { tasks, id, ...projectProperties } = project.value
    await projectService.update(projectProperties, project.value.id)
  }

  const refreshProjects = async () => {
    loadProjects.clear()//різні варіанти почистити cache
    await getProjects()
  }

  return { projects, getProjects, refreshProjects, getProject, updateProject, project }

})
