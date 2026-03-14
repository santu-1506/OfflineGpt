import React from 'react'
import { getModelById } from '../../engine/models'

function ModelLoader({ modelId, progress }) {
  const model = getModelById(modelId)

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md px-6">
        <h1 className="text-3xl font-bold text-center mb-2">Loading Model</h1>
        <p className="text-center text-gray-600 mb-8">{model?.name || 'AI Model'}</p>

        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(progress * 100, 100)}%` }}
            />
          </div>
          <p className="text-center text-sm text-gray-600 mt-2">
            {Math.round(progress * 100)}%
          </p>
        </div>

        {model && (
          <div className="text-center text-sm text-gray-500">
            <p>Downloading {model.size}</p>
            <p className="text-xs mt-2">This may take a few minutes depending on your connection</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModelLoader
