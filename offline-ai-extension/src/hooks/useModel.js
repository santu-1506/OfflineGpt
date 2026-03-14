import { useState, useCallback } from 'react'
import { initializeLLM, getEngine } from '../engine/llm'

export function useModel(modelId) {
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)

  const loadModel = useCallback(async (id) => {
    setIsLoading(true)
    setError(null)
    setProgress(0)

    try {
      await initializeLLM(id, (event) => {
        if (event.progress !== undefined) {
          setProgress(event.progress)
        }
      })
    } catch (err) {
      setError(err.message)
      setIsLoading(false)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const isModelLoaded = getEngine() !== null

  return {
    isLoading,
    progress,
    error,
    loadModel,
    isModelLoaded
  }
}
