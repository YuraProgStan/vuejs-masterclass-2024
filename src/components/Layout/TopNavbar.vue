<script setup lang="ts">
const { user } = storeToRefs(useAuthStore())
</script>
<template>
  <nav class="h-16 border-b bg-muted/40 flex gap-2 justify-between px-6 items-center">
    <form class="relative h-fit w-full max-w-96">
      <iconify-icon
        class="absolute top-[50%] translate-y-[-50%] left-2.5 text-muted-foreground"
        icon="lucide:search"
      ></iconify-icon>
      <Input class="w-full pl-8 bg-background" type="text" placeholder="Search ..." />
    </form>
    <DropdownMenu v-if="user">
      <DropdownMenuTrigger>
        <Avatar>
          <AvatarImage :src="user.avatarUrl || ''" :alt="`${user.fullname} profile picture`" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <RouterLink
            :to="{
              name: '/users/[username]',
              params: { username: user.username },
            }"
            class="w-full h-full"
          >
            Profile
          </RouterLink>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </nav>
</template>
