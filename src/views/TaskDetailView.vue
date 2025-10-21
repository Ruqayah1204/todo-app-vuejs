<template>
  <main role="main" aria-labelledby="todo-detail-heading">
    <section class="min-h-screen flex items-center justify-center py-6">
      <Card class="w-full max-w-2xl font-inter">
        <CardContent class="flex flex-col justify-center gap-4 p-6">
          <h1
            class="text-3xl font-bold text-blue-600 border-b pb-4"
            id="todo-detail-heading"
          >
            Todo Details
          </h1>
          
          <div v-if="isLoading">
            <SkeletonLoading />
          </div>
          
          <div v-else-if="isError">
            <p>Error: {{ error?.message }}</p>
          </div>
          
          <div v-else-if="!task">
            <p>Task not found</p>
          </div>
          
          <template v-else>
            <div v-if="!task.name">
              <p class="italic text-xl text-center">No task available</p>
            </div>
            
            <h2 class="font-medium text-xl">Title: {{ task.name }}</h2>
            <p class="text-gray-500 italic">
              {{ task.description || "No description available" }}
            </p>
            
            <p v-if="task.status === 'DONE'">
              Task completed at {{ new Date(task.createdAt).toLocaleString() }}
            </p>
            <p v-else>
              Task added on: {{ new Date(task.createdAt).toLocaleString() }}
            </p>
            
            <p 
              :class="`${getStatusColor(task.status)} p-2 rounded-lg`"
              aria-live="polite"
            >
              {{ task.status.replace('_', ' ').toUpperCase() }}
            </p>
            
            <div class="flex justify-between gap-4 items-center">
              <Button
                @click="handleGoBack"
                class="bg-blue-primary hover:bg-blue-secondary/90 flex items-center gap-2"
                aria-label="Go Back"
              >
                <ArrowLeftIcon class="w-4 h-4" /> Go back
              </Button>
              <EditTaskModal :task="task" @submit="handleSubmit" />
            </div>
          </template>
        </CardContent>
      </Card>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { useTaskById, useUpdateTask } from '../composables/useTodoList'
import Card from '../components/ui/Card.vue'
import CardContent from '../components/ui/CardContent.vue'
import Button from '../components/ui/Button.vue'
import EditTaskModal from '../components/EditTaskModal.vue'
import SkeletonLoading from '../components/SkeletonLoading.vue'

const route = useRoute()
const router = useRouter()
const { mutate: updateTask } = useUpdateTask()

const taskId = computed(() => route.params.id as string)
const { data: task, isLoading, isError, error } = useTaskById(taskId.value)

const handleGoBack = () => router.back()

const handleSubmit = (formData: { name: string; description: string; status: string }) => {
  if (!task.value?.id) {
    console.error('Todo ID is missing')
    return
  }

  console.log('Updating task with:', formData)

  updateTask({
    id: task.value.id,
    data: formData,
  })
}

const getStatusColor = (status: string): string => {
  const statusColorMap: Record<string, string> = {
    IN_PROGRESS: 'bg-amber-400/70',
    DONE: 'bg-green-300',
    TODO: 'bg-orange-300',
  }
  return statusColorMap[status] || 'bg-gray-100'
}
</script>
