import { useState, useCallback } from 'react'
import { streamingChat } from '../engine/llm'

export function useChat() {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(async (userMessage, modelId) => {
    const newUserMessage = { role: 'user', content: userMessage }
    setMessages(prev => [...prev, newUserMessage])
    setIsLoading(true)
    setError(null)

    try {
      let assistantMessage = { role: 'assistant', content: '' }

      await streamingChat(
        [...messages, newUserMessage],
        modelId,
        (chunk) => {
          assistantMessage.content += chunk
          setMessages(prev => {
            const updated = [...prev]
            updated[updated.length - 1] = { ...assistantMessage }
            return updated
          })
        }
      )

      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [messages])

  const clearHistory = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearHistory
  }
}
