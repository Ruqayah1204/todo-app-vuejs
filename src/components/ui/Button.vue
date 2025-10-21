<template>
  <button
    :class="cn(
      'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
      variant === 'default' && 'bg-blue-500 text-white shadow hover:bg-blue-600',
      variant === 'outline' && 'border border-gray-200 bg-white shadow-sm hover:bg-gray-50 hover:text-gray-900',
      variant === 'destructive' && 'bg-red-500 text-white shadow-sm hover:bg-red-600',
      variant === 'ghost' && 'hover:bg-gray-100 hover:text-gray-900',
      size === 'default' && 'h-9 px-4 py-2',
      size === 'sm' && 'h-8 rounded-md px-3 text-xs',
      size === 'lg' && 'h-10 rounded-md px-8',
      size === 'icon' && 'h-9 w-9',
      className
    )"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils'

interface Props {
  variant?: 'default' | 'outline' | 'destructive' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  disabled?: boolean
  className?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  disabled: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>