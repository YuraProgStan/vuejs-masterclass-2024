<script setup lang="ts">
const props = defineProps<{
  message: string
  customCode: number
  isCustomError: boolean
}>()

const error = ref({
  code: 500,
  message: 'Ops, something went wrong!',
})

if (props.isCustomError) {
  error.value.code = props.customCode
  error.value.message = props.message
}

if (props.customCode === 404) {
  error.value.message = "Sorry, we couldn't find this page"
}
</script>
<template>
  <div>
    <iconify-icon icon="lucide:triangle-alert" class="text-7xl text-destructive" />
    <h1 class="font-extrabold text-7xl text-secondary my-2">{{ error.code }}</h1>
    <p class="text-3xl font-extrabold text-primary my-2">{{ error.message }}</p>
    <div class="flex flex-col items-center justify-center gap-5 mt-6 font-light my-2">
      <p class="text-lg text-muted-foreground my-2">
        You'll find lots to explore on the home page.
      </p>
      <RouterLink to="/">
        <Button class="max-w-36">Back to homepage</Button>
      </RouterLink>
    </div>
  </div>
</template>
