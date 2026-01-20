<script setup lang="ts">
import { projectService, taskService, userService } from '@/modules'
import type { TUserEntity } from '@/modules/auth/types/registr-entity.type'
import type { TProjectEntity } from '@/modules/project/types/project-entity.type'
import type { TCreateNewTask } from '@/types/CreateNewForm'

const sheetOpen = defineModel<boolean>()

type SelectOption = { label: string; value: string | number }

const selectOptions = ref({
  profiles: [] as SelectOption[],
  projects: [] as SelectOption[],
})

const getProjectsOptions = async () => {
  const data: TProjectEntity[] = await projectService.getAll()
  if (!data) return
  selectOptions.value.projects = data.map((project) => ({
    label: project.name,
    value: project.id,
  }))
}

const getProfilesOptions = async () => {
  const data: TUserEntity[] = await userService.getAll()
  if (!data) return
  selectOptions.value.profiles = data.map((profile) => ({
    label: profile.fullname,
    value: profile.id,
  }))
}

const getOptions = async () => {
  await Promise.all([getProjectsOptions(), getProfilesOptions()])
}

watch(
  sheetOpen,
  (newValue) => {
    if (newValue) {
      getOptions()
    }
  },
  { immediate: true },
)

const { user } = storeToRefs(useAuthStore())

const createTask = async (formData: TCreateNewTask) => {
  try {
    const task = {
      ...formData,
      collaborators: [user.value!.id],
    }
    console.log('task = ', task)
    await taskService.create(task)
    sheetOpen.value = false
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <Sheet v-model:open="sheetOpen">
    <SheetContent class="p-6">
      <SheetHeader>
        <SheetTitle>Create new task</SheetTitle>
      </SheetHeader>
      <FormKit
        type="form"
        @submit="createTask"
        submit-label="Create task"
        :config="{
          validationVisibility: 'submit',
        }"
      >
        <FormKit
          type="text"
          name="name"
          id="name"
          label="Name"
          placeholder="My new task"
          validation="required|length:1,255"
        />
        <FormKit
          type="select"
          name="userId"
          id="userId"
          label="User"
          placeholder="Select a user"
          :options="selectOptions.profiles"
          validation="required"
        />
        <FormKit
          type="select"
          name="projectId"
          id="projectId"
          label="Porject"
          placeholder="Select a project"
          :options="selectOptions.projects"
          validation="required"
        />
        <FormKit
          type="textarea"
          name="description"
          id="description"
          label="Description"
          placeholder="Task description"
          validation="length:0,500"
        />
      </FormKit>
    </SheetContent>
  </Sheet>
</template>

<style scoped></style>
