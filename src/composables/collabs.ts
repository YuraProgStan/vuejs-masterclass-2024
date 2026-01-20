import { userService } from "@/modules"
import type { TProjectEntity } from "@/modules/project/types/project-entity.type"
import type { TTaskEntity } from "@/modules/task/types/task-entity.type"
import type { TGroupedCollabs } from "@/types/GroupedCollabs"

export const useCollabs = () => {
  const groupedCollabs = ref<TGroupedCollabs>({})
  const getProfilesByIds = async (userIds: string[]) => {
    try {
      const data = await userService.getProfiles(userIds)
      return data || []
    } catch (error) {
      console.error('Server error')
      return []
    }
  }
  const getGroupedCollabs = async (items: TProjectEntity[] | TTaskEntity[]) => {
    const filteredItems = items
      .filter((item) => item.collaborators.length)
    const promises = filteredItems
      .map((item) => getProfilesByIds(item.collaborators))

    const results = await Promise.all(promises)
    console.log('results = ', results)
    filteredItems.forEach((item, index) => {
      groupedCollabs.value = {
        ...groupedCollabs.value,
        [item.id]: results[index],
      }
      console.log('groupedCollabs.value')
    });

  }
  return {
    getProfilesByIds,
    groupedCollabs,
    getGroupedCollabs,
  }
}
