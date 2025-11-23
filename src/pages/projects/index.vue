<script setup lang="ts">
import { h, onMounted, ref } from 'vue'
import { projectService } from '@/modules'
import type { TProjectEntity } from '@/modules/project/types/project-entity.type'
import type { ColumnDef } from '@tanstack/vue-table'
import DataTable from '@/components/ui/data-table/DataTable.vue'
import { RouterLink } from 'vue-router'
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

const columns: ColumnDef<TProjectEntity>[] = [
  {
    accessorKey: 'name',
    header: () => h('div', { class: 'text-left' }, 'Name'),
    cell: ({ row }) => {
      return h(
        RouterLink,
        {
          to: `/projects/${row.original.slug}`,
          class: 'text-left font-medium hover:bg-mutted block w-full',
        },
        () => row.getValue('name'),
      )
    },
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-left' }, 'Status'),
    cell: ({ row }) => {
      return h('div', { class: 'text-left font-medium' }, row.getValue('status'))
    },
  },
  {
    accessorKey: 'collaborators',
    header: () => h('div', { class: 'text-left' }, 'Collaborators'),
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-left font-medium' },
        JSON.stringify(row.getValue('collaborators')),
      )
    },
  },
]
</script>

<template>
  <DataTable v-if="projects" :columns="columns" :data="projects" />
</template>
