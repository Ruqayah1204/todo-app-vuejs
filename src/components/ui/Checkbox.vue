<template>
  <input
    type="checkbox"
    :checked="checked"
    :class="cn(
      'h-4 w-4 rounded border-gray-300 focus:ring-green-500',
      checked ? 'bg-green-500 text-white' : '',
      className
    )"
    :aria-label="ariaLabel"
    readonly
  />
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils'

interface Props {
  checked: boolean
  className?: string
  ariaLabel?: string
}

defineProps<Props>()
</script>