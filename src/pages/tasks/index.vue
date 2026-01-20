<script setup lang="ts">
import { columns } from '@/utils/tableColumns/tasksColumns'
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

const tasksLoader = useTaskStore()
const { tasks } = storeToRefs(tasksLoader)
const { getTasks } = tasksLoader
await getTasks()
const { getGroupedCollabs, groupedCollabs } = useCollabs()
await getGroupedCollabs(tasks.value ?? [])
const columnsWithCollabs = columns(groupedCollabs)
</script>

<template>
  <DataTable v-if="tasks" :columns="columnsWithCollabs" :data="tasks" />
</template>
