# Offline AI Chrome Extension

A ChatGPT-like side panel that runs 100% offline using WebLLM + WebGPU.
No API keys. No internet after first model download. Conversations stay on-device.

---

## File Structure

```
offline-ai-extension/
├── manifest.json                  ← Chrome extension config (MV3)
├── package.json
├── vite.config.js
├── tailwind.config.js
└── src/
    ├── background/
    │   └── service-worker.js      ← Opens side panel on icon click
    ├── engine/
    │   ├── llm.js                 ← WebLLM init + streaming chat
    │   └── models.js              ← Available model list
    ├── hooks/
    │   ├── useModel.js            ← Model load state
    │   └── useChat.js             ← Chat message state + streaming
    └── sidepanel/
        ├── index.html
        ├── main.jsx
        ├── App.jsx                ← Root component
        ├── index.css
        └── components/
            ├── ModelLoader.jsx    ← Download progress screen
            ├── MessageBubble.jsx  ← Chat bubble (markdown support)
            └── InputBar.jsx       ← Text input + send button
```

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Build the extension
npm run build

# 3. Load in Chrome
# - Open chrome://extensions
# - Enable "Developer mode" (top right toggle)
# - Click "Load unpacked"
# - Select the /dist folder
```

---

## First Run

1. Click the extension icon in Chrome toolbar
2. Side panel opens — click "Load AI Model"
3. Model downloads once (~2GB) and is cached locally
4. Chat away — fully offline from this point

---

## Switching Models

Edit `src/engine/llm.js` and change `DEFAULT_MODEL` to one of:

| Model | Size | Notes |
|---|---|---|
| `Phi-3-mini-4k-instruct-q4f16_1-MLC` | 2.2 GB | Recommended |
| `Llama-3.2-1B-Instruct-q4f32_1-MLC` | 0.9 GB | Fastest, lightest |
| `gemma-2-2b-it-q4f16_1-MLC` | 1.5 GB | Strong reasoning |

---

## Requirements

- Chrome 113+ (WebGPU support required)
- 4GB+ RAM recommended
- GPU with WebGPU support (most modern GPUs qualify)


Refer to the HTML file for More in Depth Analysis (/Users/venkatasantosh/Documents/new/offline_chrome_extension_plan.html)