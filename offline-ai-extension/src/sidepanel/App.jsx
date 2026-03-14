import React, { useState } from 'react'
import { AVAILABLE_MODELS } from '../engine/models'
import { useModel } from '../hooks/useModel'
import { useChat } from '../hooks/useChat'
import ModelLoader from './components/ModelLoader'
import MessageBubble from './components/MessageBubble'
import InputBar from './components/InputBar'

function App() {
  const [selectedModel, setSelectedModel] = useState(AVAILABLE_MODELS[0].id)
  const { isLoading: isModelLoading, progress, isModelLoaded, loadModel, error: modelError } = useModel(selectedModel)
  const { messages, isLoading: isChatLoading, error: chatError, sendMessage, clearHistory } = useChat()

  const handleModelSelect = (modelId) => {
    setSelectedModel(modelId)
    loadModel(modelId)
  }

  const handleSendMessage = async (message) => {
    await sendMessage(message, selectedModel)
  }

  if (isModelLoading) {
    return <ModelLoader modelId={selectedModel} progress={progress} />
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {!isModelLoaded && (
        <div className="p-4 bg-white border-b">
          <h2 className="text-lg font-semibold mb-3">Select a Model</h2>
          <div className="space-y-2">
            {AVAILABLE_MODELS.map(model => (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model.id)}
                className="w-full text-left p-3 rounded border border-gray-200 hover:bg-gray-100"
              >
                <div className="font-semibold">{model.name}</div>
                <div className="text-sm text-gray-600">{model.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {isModelLoaded && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <p className="text-lg font-medium">Start a conversation</p>
                <p className="text-sm">Your messages will appear here</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <MessageBubble key={idx} role={msg.role} content={msg.content} />
              ))
            )}
            {isChatLoading && <div className="text-center text-gray-400">Thinking...</div>}
            {chatError && <div className="text-red-500 text-center">{chatError}</div>}
          </div>

          <div className="border-t bg-white p-4">
            <InputBar onSend={handleSendMessage} disabled={isChatLoading} onClear={clearHistory} />
          </div>
        </>
      )}

      {modelError && <div className="text-red-500 text-center p-4">{modelError}</div>}
    </div>
  )
}

export default App
