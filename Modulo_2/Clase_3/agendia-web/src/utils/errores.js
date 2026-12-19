export function mensajeDeError(error) {
  if (error.response) {
    return error.response.data.error
  }
  return 'No pudimos conectar con Agendia. Revisa que la API esté encendida.'
}