import { createContext, useContext, useEffect, useState } from 'react'
import { LLAVE_TOKEN } from '../api/cliente.js'
import { pedirToken, obtenerYo } from '../services/auth.service.js'

const SesionContext = createContext(null)

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [revisando, setRevisando] = useState(() => localStorage.getItem(LLAVE_TOKEN) !== null)

  useEffect(() => {
    if (!localStorage.getItem(LLAVE_TOKEN)) return
    obtenerYo()
      .then((datos) => setUsuario(datos))
      .catch(() => localStorage.removeItem(LLAVE_TOKEN))
      .finally(() => setRevisando(false))
  }, [])

  async function ingresar(correo, contrasena) {
    const token = await pedirToken(correo, contrasena)
    localStorage.setItem(LLAVE_TOKEN, token)
    setUsuario(await obtenerYo())
  }

  function salir() {
    localStorage.removeItem(LLAVE_TOKEN)
    setUsuario(null)
  }

  return (
    <SesionContext.Provider value={{ usuario, revisando, ingresar, salir }}>
      {children}
    </SesionContext.Provider>
  )
}

export function useSesion() {
  return useContext(SesionContext)
}