<script setup lang="ts">
import { columns } from '@/utils/tableColumns/projectsColumns'
usePageStore().pageData.title = 'Projects'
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

const projectsLoader = useProjectStore()
const { projects } = storeToRefs(projectsLoader)
const { getProjects } = projectsLoader
await getProjects()
const { getGroupedCollabs, groupedCollabs } = useCollabs()
await getGroupedCollabs(projects.value ?? [])
const columnsWithCollabs = columns(groupedCollabs)
useMeta({
  title: 'Projects | Pulse',
  description: {
    name: 'description',
    content: 'Pulse is a ...',
  },
})
</script>

<template>
  <DataTable v-if="projects" :columns="columnsWithCollabs" :data="projects" />
</template>
