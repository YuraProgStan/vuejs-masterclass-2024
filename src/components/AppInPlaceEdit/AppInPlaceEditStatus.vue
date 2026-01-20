<script setup lang="ts">
const value = defineModel<'in_progress' | 'completed'>()

const emit = defineEmits(['commit'])

// interface Props { //варіант для vuejs 3.4
//   readonly?: boolean
// }

// const props = withDefaults(defineProps<Props>(), {
//   readonly: false,
// })
const { readonly = false } = defineProps<{
  readonly?: boolean
}>()


const toggleValue = () => {
  if (readonly) return
  value.value = value.value === 'completed' ? 'in_progress' : 'completed'
  emit('commit')
}
</script>

<template>
  <div class="text-2xl cursor-pointer" @click="toggleValue">
    <Transition name="scale" mode="out-in">
      <iconify-icon
        v-if="value === 'completed'"
        icon="lucide:circle-check"
        class="text-green-500"
      />
      <iconify-icon v-else icon="lucide:circle-dot" class="text-gray-500" />
    </Transition>
  </div>
</template>

<style scoped>
/* .v-enter-active,
.v-leave-active {
  transition: transform 0.1s;
}

.v-enter-form,
.v-leave-to {
  transform: scale(0.3);
} */
</style>
