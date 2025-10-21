<template>
  <div>
    <Button @click="isOpen = true" class="bg-green-600 hover:bg-green-600/90">
      Edit Task
    </Button>

    <Modal :open="isOpen" @close="isOpen = false">
      <form @submit.prevent="handleSubmit">
        <h3 class="text-lg font-semibold mb-4">Edit Task</h3>
        
        <div class="grid gap-4 py-4">
          <div class="grid gap-3">
            <Input
              id="name"
              v-model="formData.name"
              aria-label="Edit task title"
            />
            <Input
              id="description"
              v-model="formData.description"
              aria-label="Edit todo description"
              placeholder="Enter description"
            />
          </div>

          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2">
              <input
                type="radio"
                id="todo"
                value="TODO"
                v-model="formData.status"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <label for="todo" class="text-sm font-medium text-gray-700">Not Completed</label>
            </div>

            <div class="flex items-center gap-2">
              <input
                type="radio"
                id="in-progress"
                value="IN_PROGRESS"
                v-model="formData.status"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <label for="in-progress" class="text-sm font-medium text-gray-700">In Progress</label>
            </div>

            <div class="flex items-center gap-2">
              <input
                type="radio"
                id="done"
                value="DONE"
                v-model="formData.status"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <label for="done" class="text-sm font-medium text-gray-700">Completed</label>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-4">
          <Button type="button" variant="outline" @click="isOpen = false">
            Cancel
          </Button>
          <Button 
            type="submit"
            class="bg-blue-primary hover:bg-blue-primary/90"
          >
            Save changes
          </Button>
        </div>
      </form>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { Task } from '../lib/todoApi'
import Button from './ui/Button.vue'
import Input from './ui/Input.vue'
import Modal from './ui/Modal.vue'

interface Props {
  task: Task
}

const props = defineProps<Props>()

const emit = defineEmits<{
  submit: [data: { name: string; description: string; status: string }]
}>()

const isOpen = ref(false)

const formData = reactive({
  name: '',
  description: '',
  status: 'TODO'
})

// Update form data when task prop changes
watch(() => props.task, (newTask) => {
  if (newTask) {
    formData.name = newTask.name || ''
    formData.description = newTask.description || ''
    formData.status = newTask.status || 'TODO'
  }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', {
    name: formData.name,
    description: formData.description,
    status: formData.status
  })
  isOpen.value = false
}
</script>