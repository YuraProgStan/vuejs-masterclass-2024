<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { AvatarRoot } from "reka-ui"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const avatarVariant = cva(
  'relative flex shrink-0 overflow-hidden rounded-full',
  {
    variants: {
      size: {
        sm: 'size-6',
        base: 'size-8',
        lg: 'size-32',
      },
    },
    defaultVariants: {
      size: 'base',
    },
  }
)

type AvatarProps = VariantProps<typeof avatarVariant>

const props = defineProps<{
  class?: HTMLAttributes["class"]
  size?: AvatarProps['size']
}>()

//  :class="cn('relative flex size-8 shrink-0 overflow-hidden rounded-full', props.class)"
</script>

<template>
  <AvatarRoot
    data-slot="avatar"
    :class="cn(avatarVariant({ size: props.size }), props.class)"
  >
    <slot />
  </AvatarRoot>
</template>
