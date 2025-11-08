import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const api = axios.create({ baseURL: API_BASE, timeout: 30000 });

// Example wrapper for LLM inference — prefers RunPod URL to reduce external API calls
export async function infer(prompt: string, opts = {}) {
  const runpodUrl = process.env.RUNPOD_URL;
  if (runpodUrl) {
    // POST to RunPod LLM endpoint (server side should proxy or sign)
    const res = await api.post('/runpod/infer', { prompt, opts });
    return res.data;
  } else {
    const res = await api.post('/llm/fallback', { prompt, opts });
    return res.data;
  }
}

export default api;
