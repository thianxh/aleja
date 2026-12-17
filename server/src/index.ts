import { aleja } from './agent/aleja'

console.log('Llamando a Aleja...')
const inicio = Date.now()

try {
  const result = await aleja.invoke('Hola, ¿quién eres y qué puedes hacer?')
  console.log(`Respuesta recibida en ${Date.now() - inicio} ms:`)
  console.log(result)
} catch (error) {
  console.error('Error al llamar a Aleja:', error)
}
