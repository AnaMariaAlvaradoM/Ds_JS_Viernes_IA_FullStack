import cliente from '../api/cliente.js'

export async function listarCitas() {
  const respuesta = await cliente.get('/api/citas')
  return respuesta.data
}

export async function cambiarEstadoCita(id, estado) {
  const respuesta = await cliente.patch(`/api/citas/${id}`, { estado })
  return respuesta.data
}