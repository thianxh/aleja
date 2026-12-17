import { Agent } from '@strands-agents/sdk'
import { model } from './model'
import { ALEJA_PROMPT } from './prompts/aleja'

export function crearAleja() {
  return new Agent({
    model,
    systemPrompt: ALEJA_PROMPT,
    printer: false,
  })
}
