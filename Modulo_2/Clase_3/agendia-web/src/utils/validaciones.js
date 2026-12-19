const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarIngreso({ correo, contrasena }) {
  const errores = {}
  if (!PATRON_CORREO.test(correo)) {
    errores.correo = 'Escribe un correo válido, por ejemplo nombre@correo.com'
  }
  if (contrasena === '') {
    errores.contrasena = 'Escribe tu contraseña'
  }
  return errores
}

export function validarRegistro({ nombre, correo, contrasena }) {
  const errores = validarIngreso({ correo, contrasena })
  if (nombre.trim() === '') {
    errores.nombre = 'Escribe tu nombre'
  }
  if (contrasena.length < 8) {
    errores.contrasena = 'La contraseña debe tener al menos 8 caracteres'
  }
  return errores
}