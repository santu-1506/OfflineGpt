export const AVAILABLE_MODELS = [
  {
    id: 'Mistral-7B-Instruct-q4f32_1',
    name: 'Mistral 7B',
    description: 'Fast and efficient 7B model',
    size: '4.2 GB'
  },
  {
    id: 'Llama-2-7b-chat-hf-q4f32_1',
    name: 'Llama 2 7B Chat',
    description: 'Meta\'s Llama 2 optimized for chat',
    size: '4.2 GB'
  },
  {
    id: 'TinyLlama-1.1B-Chat-v1.0-q4f16_1',
    name: 'TinyLlama 1.1B',
    description: 'Lightweight model for quick responses',
    size: '0.6 GB'
  }
]

export function getModelById(modelId) {
  return AVAILABLE_MODELS.find(model => model.id === modelId)
}
