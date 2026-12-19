import cliente from '../api/cliente.js'

export async function listarServicios() {
  const respuesta = await cliente.get('/api/servicios')
  return respuesta.data
}

export async function obtenerServicio(id) {
  const respuesta = await cliente.get(`/api/servicios/${id}`)
  return respuesta.data
}