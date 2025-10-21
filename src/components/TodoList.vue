<template>
  <section aria-labelledby="todo-list-section" class="grid gap-4">
    <h2 id="todo-list-section" class="sr-only">Todo List</h2>
    
    <Card class="w-full mx-auto p-0">
      <CardContent class="p-0">
        <div class="flex flex-row items-center justify-between gap-3 bg-[rgba(242,243,242,.753)] p-2 rounded-t-xl">
          <Label htmlFor="search" class="sr-only">Search Task</Label>
          <Input
            id="search"
            type="text"
            placeholder="Search task"
            class="border-none"
            v-model="searchQuery"
          />
          <Select 
            v-model="filter" 
            class="w-[180px]"
            aria-label="Filter task by status"
          >
            <option value="">Filter</option>
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="not-completed">Not Completed</option>
            <option value="in-progress">In Progress</option>
          </Select>
        </div>

        <!-- Loading state -->
        <div v-if="isLoading" class="p-4 space-y-4">
          <div v-for="index in 3" :key="index" class="flex items-center justify-between p-2">
            <div class="flex items-center space-x-4">
              <div class="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
              <div class="h-4 w-48 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div class="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>

        <ul v-else role="list" class="px-4">
          <li v-if="paginatedList.length === 0 && !isLoading" class="p-2 text-gray-500">
            No task found.
          </li>
          <li
            v-else
            v-for="task in paginatedList"
            :key="task.id"
            role="group"
            class="flex justify-between gap-8 items-center p-2 odd:border-y odd:border-gray-200"
          >
            <div class="flex gap-4 items-center">
              <Checkbox
                :checked="task.status === 'DONE'"
                class="data-[state=checked]:bg-green-500 data-[state=checked]:text-white"
                :aria-label="`${task.name} completed`"
              />
              <router-link :to="`/task/${task.id}`" class="line-clamp-1">
                {{ task.name }}
              </router-link>
            </div>
            <ConfirmModal @confirm="handleDeleteTask(task.id)" />
          </li>
        </ul>
      </CardContent>
    </Card>

    <!-- Pagination -->
    <div class="flex gap-2 flex-wrap justify-center mt-4">
      <Button
        v-for="pageNum in totalPages"
        :key="pageNum"
        :variant="page === pageNum ? 'default' : 'outline'"
        :class="`px-3 ${page === pageNum ? 'bg-blue-secondary text-white hover:bg-blue-secondary/90' : ''}`"
        @click="page = pageNum"
      >
        {{ pageNum }}
      </Button>
    </div>

    <div class="flex justify-center items-center gap-4 mt-4">
      <Button
        class="bg-blue-secondary hover:bg-blue-secondary/90"
        aria-label="Previous Page"
        @click="page = page - 1"
        :disabled="page === 1"
      >
        Prev
      </Button>
      <p class="mx-4">Page: {{ page }} of {{ totalPages }}</p>
      <Button
        class="bg-blue-secondary hover:bg-blue-secondary/90"
        aria-label="Next Page"
        @click="page = page + 1"
        :disabled="page === totalPages"
      >
        Next
      </Button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDeleteTaskById, useTaskList } from '../composables/useTodoList'
import Button from './ui/Button.vue'
import Card from './ui/Card.vue'
import CardContent from './ui/CardContent.vue'
import Input from './ui/Input.vue'
import Select from './ui/Select.vue'
import Checkbox from './ui/Checkbox.vue'
import Label from './ui/Label.vue'
import ConfirmModal from './ConfirmModal.vue'

const page = ref(1)
const filter = ref('')
const searchQuery = ref('')
const ITEMS_PER_PAGE = 10

const { data: tasks, isLoading} = useTaskList()
const deleteTask = useDeleteTaskById()


const handleDeleteTask = (id: string) => {
  deleteTask.mutate(id)
  console.log('deleted item', id)
}

const filteredData = computed(() => {
  if (!tasks.value) return []

  let filterResult = tasks.value

  if (filter.value === 'completed') {
    filterResult = filterResult.filter((task) => task.status === 'DONE')
  } else if (filter.value === 'not-completed') {
    filterResult = filterResult.filter((task) => task.status === 'TODO')
  } else if (filter.value === 'in-progress') {
    filterResult = filterResult.filter((task) => task.status === 'IN_PROGRESS')
  }

  if (searchQuery.value) {
    filterResult = filterResult.filter((task) =>
      task.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  return filterResult
})

const totalItems = computed(() => filteredData.value.length)
const totalPages = computed(() => Math.ceil(totalItems.value / ITEMS_PER_PAGE))
const startIndex = computed(() => page.value * ITEMS_PER_PAGE - ITEMS_PER_PAGE)
const endIndex = computed(() => startIndex.value + ITEMS_PER_PAGE)

const paginatedList = computed(() => {
  return filteredData.value.slice(startIndex.value, endIndex.value)
})

// Watch for filter/search changes and reset page
import { watch } from 'vue'
watch([filter, searchQuery], () => {
  page.value = 1
})
</script>