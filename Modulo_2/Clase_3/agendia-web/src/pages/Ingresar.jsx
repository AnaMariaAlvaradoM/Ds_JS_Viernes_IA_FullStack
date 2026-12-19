import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import MensajeError from '../components/MensajeError.jsx'
import { useSesion } from '../context/SesionContext.jsx'
import { validarIngreso } from '../utils/validaciones.js'
import { mensajeDeError } from '../utils/errores.js'

function Ingresar() {
  const [datos, setDatos] = useState({ correo: '', contrasena: '' })
  const [errores, setErrores] = useState({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)
  const { ingresar } = useSesion()
  const navegar = useNavigate()

  function cambiar(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value })
  }

  async function enviar(evento) {
    evento.preventDefault()
    const encontrados = validarIngreso(datos)
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    setErrorServidor('')
    try {
      await ingresar(datos.correo, datos.contrasena)
      navegar('/citas')
    } catch (error) {
      setErrorServidor(mensajeDeError(error))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="mx-auto grid max-w-sm gap-4 rounded-xl bg-white p-8 shadow">
      <h2 className="text-2xl font-semibold text-slate-800">Ingresar</h2>
      <div className="grid gap-1">
        <label htmlFor="correo">Correo</label>
        <input id="correo" name="correo" type="email" value={datos.correo} onChange={cambiar} className="rounded border p-2" />
        {errores.correo && <span className="text-sm text-rose-600">{errores.correo}</span>}
      </div>
      <div className="grid gap-1">
        <label htmlFor="contrasena">Contraseña</label>
        <input id="contrasena" name="contrasena" type="password" value={datos.contrasena} onChange={cambiar} className="rounded border p-2" />
        {errores.contrasena && <span className="text-sm text-rose-600">{errores.contrasena}</span>}
      </div>
      {errorServidor && <MensajeError mensaje={errorServidor} />}
      <button type="submit" disabled={enviando} className="rounded-lg bg-teal-700 p-2 text-white disabled:opacity-50">
        {enviando ? 'Ingresando...' : 'Ingresar'}
      </button>
      <Link to="/registro" className="text-sm text-teal-700 underline">¿No tienes cuenta? Regístrate</Link>
    </form>
  )
}

export default Ingresar