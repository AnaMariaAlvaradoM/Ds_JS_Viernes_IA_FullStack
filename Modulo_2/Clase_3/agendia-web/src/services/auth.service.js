
import cliente from '../api/cliente.js'
2
export async function registrar(nombre, correo, contrasena) {
  const respuesta = await cliente.post('/api/auth/registro', { nombre, correo, contrasena })
  return respuesta.data
}
3
export async function pedirToken(correo, contrasena) {
  const respuesta = await cliente.post('/api/auth/login', { correo, contrasena })
  return respuesta.data.token
}
4
export async function obtenerYo() {
  const respuesta = await cliente.get('/api/auth/yo')
  return respuesta.data
}