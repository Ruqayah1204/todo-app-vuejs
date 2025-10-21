<template>
  <div>
    <Button
      variant="ghost"
      @click="isOpen = true"
      aria-label="Delete task"
    >
      <TrashIcon class="w-4 h-4 text-red-500" />
    </Button>

    <Modal :open="isOpen" @close="isOpen = false">
      <div>
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Are you sure you want to delete this task?</h3>
        
        <div class="flex justify-between gap-3 mt-6">
          <Button variant="outline" @click="isOpen = false">
            Cancel
          </Button>
          <Button 
            variant="outline"
            @click="handleConfirm"
            class="w-full flex items-center justify-center gap-2"
          >
            <TrashIcon class="w-4 h-4 text-red-500" />
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import Button from './ui/Button.vue'
import Modal from './ui/Modal.vue'

const isOpen = ref(false)

const emit = defineEmits<{
  confirm: []
}>()

const handleConfirm = () => {
  emit('confirm')
  isOpen.value = false
}
</script>