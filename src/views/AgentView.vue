<template>
  <div class="p-4 max-w-4xl mx-auto">
    <!-- Header with back button -->
    <div class="flex items-center gap-4 mb-6">
      <router-link 
        to="/" 
        class="flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors"
      >
        <ArrowLeftIcon class="w-4 h-4" />
        Back to Tasks
      </router-link>
      <h1 class="text-2xl font-bold">AI Task Assistant</h1>
    </div>
    
    <div class="border rounded-lg p-4 h-96 overflow-y-auto mb-4 bg-gray-50">
      <p v-if="messages.length === 0" class="text-gray-500 text-center">
        👋 Hi! I'm your AI task assistant. Ask me anything about organizing your tasks!
      </p>
      
      <div v-else class="space-y-3">
        <div 
          v-for="(message, i) in messages" 
          :key="i" 
          :class="`p-3 rounded-lg ${
            message.role === 'user' 
              ? 'bg-blue-500 text-white ml-8' 
              : 'bg-white border mr-8'
          }`"
        >
          <strong class="text-sm opacity-75">
            {{ message.role === 'user' ? 'You' : 'AI Assistant' }}:
          </strong>
          <p class="mt-1">{{ message.content }}</p>
        </div>
        
        <div v-if="loading" class="bg-white border mr-8 p-3 rounded-lg">
          <strong class="text-sm opacity-75">AI Assistant:</strong>
          <p class="mt-1 text-gray-500">Thinking...</p>
        </div>
      </div>
    </div>

    <div class="flex gap-2">
      <input
        class="border rounded-lg p-3 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        v-model="input"
        @keypress="handleKeyPress"
        placeholder="Ask me to help with your tasks..."
        :disabled="loading"
      />
      <Button 
        @click="sendMessage" 
        :disabled="loading || !input.trim()"
        class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-3"
      >
        {{ loading ? 'Sending...' : 'Send' }}
      </Button>
    </div>
    
    <div class="mt-4">
      <p class="text-sm text-gray-600">
        Try asking: "Suggest 5 morning routine tasks" or "Help me plan my workday"
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import Button from '../components/ui/Button.vue'
import { useAI } from '../composables/useAI'

interface Message {
  role: string
  content: string
}

const messages = ref<Message[]>([])
const input = ref('')

const { loading, sendMessage: sendAIMessage } = useAI()

const sendMessage = async () => {
  if (!input.value.trim()) return

  const userMessage: Message = { role: 'user', content: input.value }
  const newMessages = [...messages.value, userMessage]
  messages.value = newMessages
  const userInput = input.value
  input.value = ''

  try {
    // Send to AI
    const aiResponse = await sendAIMessage(newMessages)
    const aiMessage: Message = { role: 'assistant', content: aiResponse }
    messages.value = [...messages.value, aiMessage]
  } catch (error) {
    console.error('AI Error:', error)
    const errorMessage: Message = { 
      role: 'assistant', 
      content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.` 
    }
    messages.value = [...messages.value, errorMessage]
  }
}

const handleKeyPress = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}
</script>