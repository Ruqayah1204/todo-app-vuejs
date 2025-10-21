<template>
  <div>
    <Button @click="isOpen = true" class="bg-blue-primary hover:bg-blue-primary/90 self-end text-white" type="button">
      <PlusIcon class="w-4 h-4 mr-1" />Add Task
    </Button>

    <Modal :open="isOpen" @close="isOpen = false">
      <form @submit.prevent="handleSubmit">
        <div class="mb-6">
          <h3 class="text-2xl text-blue-primary font-semibold">Add Task</h3>
        </div>
        
        <div class="grid gap-4 py-4">
          <div class="grid gap-3">
            <Input
              id="name"
              v-model="taskName"
              placeholder="Enter new task"
              aria-label="Add task title"
              required
            />
            <textarea
              v-model="description"
              placeholder="Enter description"
              name="description"
              rows="3"
              class="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            ></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" @click="isOpen = false">
            Cancel
          </Button>
          <Button 
            type="submit" 
            :disabled="!taskName.trim()"
            class="bg-blue-primary hover:bg-blue-primary/90 text-white"
          >
            Submit
          </Button>
        </div>
      </form>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { PlusIcon } from '@heroicons/vue/24/outline'
import { useCreateTask } from '../composables/useTodoList'
import Button from './ui/Button.vue'
import Input from './ui/Input.vue'
import Modal from './ui/Modal.vue'

const isOpen = ref(false)
const taskName = ref('')
const description = ref('')

const { mutate: createTask } = useCreateTask()

const handleSubmit = () => {
  if (!taskName.value.trim()) return

  const taskData = {
    name: taskName.value,
    description: description.value || undefined,
    status: 'TODO',
  }

  createTask({ data: taskData })

  // Reset form
  taskName.value = ''
  description.value = ''
  isOpen.value = false
}
</script>