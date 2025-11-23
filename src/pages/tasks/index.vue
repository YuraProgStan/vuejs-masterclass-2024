<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { taskService } from '@/modules'
import type { TTaskEntity } from '@/modules/task/types/task-entity.type'
import { Button } from '@/components/ui/button'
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
;(async () => {
  const data = await taskService.getAll()
  tasks.value = data
  console.log('projects :', tasks)
})()
</script>

<template>
  <div>
    <h1>Tasks Page</h1>
    <RouterLink to="/">Go to home</RouterLink>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.name }}
      </li>
    </ul>
    <div>
      <Button>Click me</Button>
    </div>
  </div>
</template>
