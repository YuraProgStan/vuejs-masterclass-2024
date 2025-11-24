<script setup lang="ts">
import { taskService } from '@/modules'
import type { TTaskEntity } from '@/modules/task/types/task-entity.type'
import { columns } from '@/utilis/tableColumns/tasksColumns'
usePageStore().pageData.title = 'My Tasks'
// const projects = ref<TProjectEntity[]>([])
// const loading = ref(true) //ref create reactive variable in vue, it keep track with vue, when changed, it causes the component to be re-rendered

// onMounted(async () => { //Executes code when the component is inserted into the DOM (queries, initialization, timers)
//   try {
//     console.log('start mount')
//     const res = await projectService.getAll()
//     projects.value = res
//     console.log(' projects.value = ', projects.value)
//   } finally {
//     loading.value = false
//   }
// })

const tasks = ref<TTaskEntity[] | null>(null)
const getTasks = async () => {
  const data = await taskService.getAll()
  tasks.value = data
  console.log('projects :', tasks)
}
await getTasks()

</script>

<template>
  <DataTable v-if="tasks" :columns="columns" :data="tasks" />
</template>
