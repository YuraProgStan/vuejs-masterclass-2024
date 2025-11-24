<script setup lang="ts">
import { projectService } from '@/modules'
import type { TProjectEntity } from '@/modules/project/types/project-entity.type'


const route = useRoute('/projects/[id]')

const project = ref<TProjectEntity | null>(null)

const getProject = async () => {
  const slug = route.params.slug as string // ← важно!

  const data = await projectService.getById(slug)

  project.value = data
}

await getProject()
</script>

<template>
  <Table>
    <TableRow>
      <TableHead class="w-[100px]"> Name </TableHead>
      <TableCell> Lorem ipsum dolor sit amet. </TableCell>
    </TableRow>

    <TableRow>
      <TableHead class="w-[100px]"> Description </TableHead>
      <TableCell>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. ...
      </TableCell>
    </TableRow>

    <TableRow>
      <TableHead class="w-[100px]"> Status </TableHead>
      <TableCell>In progress</TableCell>
    </TableRow>

    <TableRow>
      <TableHead class="w-[100px]"> Collaborators </TableHead>
      <TableCell>
        <div class="flex">
          <Avatar
            class="-mr-4 border border-primary hover:scale-110 transition-transform"
            v-for="n in 5"
            :key="n"
          >
            <RouterLink class="w-full h-full flex items-center justify-center" to="">
              <AvatarImage src="" alt="" />
              <AvatarFallback> </AvatarFallback>
            </RouterLink>
          </Avatar>
        </div>
      </TableCell>
    </TableRow>
  </Table>

  <section class="mt-10 flex flex-col md:flex-row gap-5 justify-between grow">
    <div class="flex-1">
      <h2 class="mb-4 text-lg font-semibold w-fit">Tasks</h2>

      <div class="overflow-hidden overflow-y-auto rounded-md bg-slate-900 h-80">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-[100px]"> Name </TableHead>
              <TableHead class="w-[100px]"> Status </TableHead>
              <TableHead class="w-[100px]"> Due Date </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="n in 5" :key="n">
              <TableCell> Lorem ipsum dolor sit amet. </TableCell>
              <TableCell> In progress </TableCell>
              <TableCell> 22/08/2024 </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
    <div class="flex-1">
      <h2>Documents</h2>
      <div class="table-container">
        <p class="text-muted-foreground text-sm font-semibold px-4 py-3">
          This project doesn't have documents yet...
        </p>
        <!-- <Table>
          <TableHeader>
            <TableRow>
              <TableHead> Name </TableHead>
              <TableHead> Visibility </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell> Lorem ipsum dolor sit amet. </TableCell>
              <TableCell> Private </TableCell>
            </TableRow>
          </TableBody>
        </Table> -->
      </div>
    </div>
  </section>
</template>

<style>
/* th {
  @apply w-[100px];
}

h2 {
  @apply mb-4 text-lg font-semibold w-fit;
}

.table-container {
  @apply overflow-hidden overflow-y-auto rounded-md bg-slate-900 h-80;
} */
</style>