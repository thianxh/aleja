import { Agent } from '@strands-agents/sdk'
import { model } from './model'

export const aleja = new Agent({
  model,
  systemPrompt:
    'Eres Aleja, una psicóloga virtual de apoyo. Responde en español, ' +
    'de forma breve y amable.',
})
