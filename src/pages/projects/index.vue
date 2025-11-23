<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { projectService } from '@/modules'
import type { TProjectEntity } from '@/modules/project/types/project-entity.type'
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

const projects = ref<TProjectEntity[] | null>(null)
;(async () => {
  const data = await projectService.getAll()
  projects.value = data
  console.log('projects :', projects)
})()
</script>

<template>
  <div>
    <h1>Projects Page</h1>
    <RouterLink to="/">Go to home</RouterLink>
    <ul>
      <li v-for="project in projects" :key="project.id">
        {{ project.name }}
      </li>
    </ul>
  </div>
</template>
