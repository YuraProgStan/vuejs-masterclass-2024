import type { TProjectEntity } from '@/modules/project/types/project-entity.type'
import type { ColumnDef } from '@tanstack/vue-table'
import { RouterLink } from 'vue-router'
import type { Ref } from 'vue'
import type { TGroupedCollabs } from '@/types/GroupedCollabs'
import AvatarImage from '@/components/ui/avatar/AvatarImage.vue'
import Avatar from '@/components/ui/avatar/Avatar.vue'
import AvatarFallback from '@/components/ui/avatar/AvatarFallback.vue'
import { h } from 'vue'
import AppInPlaceEditStatus from '@/components/AppInPlaceEdit/AppInPlaceEditStatus.vue'
export const columns = (collabs: Ref<TGroupedCollabs>): ColumnDef<TProjectEntity>[] => [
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
      return h(AppInPlaceEditStatus, { modelValue: row.original.status, readonly: true })
    },
  },
  {
    accessorKey: 'collaborators',
    header: () => h('div', { class: 'text-left' }, 'Collaborators'),
    cell: ({ row }) => {
      const projectCollabs = collabs.value[row.original.id];
      return h(
        'div',
        { class: 'text-left font-medium h-20 flex items-center' },
        Array.isArray(projectCollabs) && projectCollabs.length > 0
          ? collabs.value[row.original.id]?.map((collab) => {
            return h(RouterLink, { to: `/users/${collab.username}` }, () => {
              return h(Avatar, { class: 'hover:scale-110 transition-transform' }, () => h(AvatarImage, { src: collab.avatarUrl || '' })
              )
            })
          })
          : row.original.collaborators.map(() => {
            return h(Avatar, { class: "animate-pulse" }, () => h(AvatarFallback))
          })
      )
    },
  },
]
