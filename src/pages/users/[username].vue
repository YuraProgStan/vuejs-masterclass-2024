<script setup lang="ts">
import { userService } from '@/modules'
import type { TUserEntity } from '@/modules/auth/types/registr-entity.type'

// const { user } = storeToRefs(useAuthStore())
const route = useRoute()
const username = route.params.username as string
const profile = ref<TUserEntity | null>(null)

// onMounted(async () => {
// Завантажуємо дані, якщо вони ще не завантажені
//   if (!user.value) {
//     try {
//       await authStore.loadProfile()
//       console.log('User loaded:', user.value)
//     } catch (error) {
//       console.error('Failed to load user profile:', error)
//     }
//   }
const fetchUserProfile = async () => {
  try {
    const data = await userService.getProfile({ column: 'username', value: username })
    profile.value = data
  } catch (error: any) {
    console.error('Failed to load user profile:', error)
    useErrorStore().setError({ error: error.message, customCode: error.status })
  }
}

onMounted(async () => {
  await fetchUserProfile()
})
usePageStore().pageData.title = ''
</script>

<template>
  <div class="mx-auto mb-10 flex w-full flex-col items-center justify-center py-10 text-center">
    <div class="flex flex-col items-center justify-center pb-4">
      <Avatar size="lg">
        <AvatarImage :src="profile?.avatarUrl || ''" alt="@radix-vue" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <p class="mt-2 text-gray-500">@username</p>
      <h1 class="mt-5 text-4xl font-bold">{{ profile?.fullname }}</h1>
      <p class="mt-2 text-sm">{{ profile?.bio }}</p>
    </div>
    <Button>Edit profile</Button>
  </div>
</template>

<style scoped></style>
