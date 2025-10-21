<template>
  <main role="main" aria-labelledby="main-heading">
    <section class="min-h-screen flex items-center justify-center p-6">
      <Card class="w-full max-w-2xl font-inter bg-transparent shadow-gray-200 shadow-md  border-gray-300">
        <CardContent class="flex flex-col justify-center gap-4 ">
          <div class="flex items-center justify-between border-b pb-4">
            <h1
              id="main-heading"
              aria-label="Todo App Heading"
              class="text-3xl font-bold text-blue-primary"
            >
              Todo App
            </h1>
            <router-link to="/agent">
              <Button class="flex items-center gap-2 bg-blue-secondary hover:bg-blue-secondary/90 text-white">
                <BotIcon class="w-4 h-4" />
                AI Assistant
              </Button>
            </router-link>
          </div>
          
          <CreateTaskModal />
          <TodoList />
        </CardContent>
      </Card>
    </section>
  </main>
</template>

<script setup lang="ts">
import { BotIcon } from 'lucide-vue-next'
import Card from '../components/ui/Card.vue'
import CardContent from '../components/ui/CardContent.vue'
import Button from '../components/ui/Button.vue'
import CreateTaskModal from '../components/CreateTaskModal.vue'
import TodoList from '../components/TodoList.vue'
</script>