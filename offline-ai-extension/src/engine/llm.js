import * as webLLM from '@mlc-ai/web-llm'

let engine = null

export async function initializeLLM(modelId, callback) {
  if (engine) {
    return engine
  }

  engine = new webLLM.MLCEngine()

  engine.setInitProgressCallback(callback)

  await engine.reload(modelId)

  return engine
}

export async function streamingChat(messages, modelId, onChunk) {
  if (!engine) {
    throw new Error('LLM engine not initialized')
  }

  try {
    const stream = await engine.chat.completions.create({
      model: modelId,
      messages: messages,
      stream: true,
      max_tokens: 1024
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0].delta.content
      if (content) {
        onChunk(content)
      }
    }
  } catch (error) {
    console.error('Streaming chat error:', error)
    throw error
  }
}

export function getEngine() {
  return engine
}
