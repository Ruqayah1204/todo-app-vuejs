import { ref } from 'vue'
import { GoogleGenerativeAI } from '@google/generative-ai'

interface Message {
  role: string
  content: string
}

export const useAI = () => {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const sendMessage = async (messages: Message[]): Promise<string> => {
    loading.value = true
    error.value = null

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      
      if (!apiKey) {
        throw new Error('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file.')
      }

      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

      // System prompt for the todo assistant
      const systemPrompt = `You are a helpful AI assistant for a Todo App. You help users with:
- Task suggestions and planning
- Organizing and prioritizing tasks
- Breaking down complex tasks into smaller ones
- Time management advice
- Productivity tips

Keep responses concise and actionable. Focus on helping users manage their tasks effectively.`

      // Format conversation for Gemini
      const conversationHistory = messages
        .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n')

      const prompt = `${systemPrompt}

Conversation history:
${conversationHistory}`

      const result = await model.generateContent(prompt)
      const response = await result.response
      const text = response.text()

      return text || 'No response generated.'
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      error.value = errorMessage
      console.error('AI Error:', err)
      throw new Error(errorMessage)
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    sendMessage
  }
}