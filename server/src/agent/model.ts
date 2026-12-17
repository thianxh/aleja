import { GoogleModel } from '@strands-agents/sdk/models/google'

const apiKey = process.env.GEMINI_API_KEY
const modelId = process.env.GEMINI_MODEL

if (!apiKey) throw new Error('Falta GEMINI_API_KEY en el archivo .env')
if (!modelId) throw new Error('Falta GEMINI_MODEL en el archivo .env')

export const model = new GoogleModel({
  apiKey,
  modelId,
  params: { temperature: 0.3 },
})
