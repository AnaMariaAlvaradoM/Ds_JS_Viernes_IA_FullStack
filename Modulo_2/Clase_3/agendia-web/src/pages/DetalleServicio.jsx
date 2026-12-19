import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Cargando from '../components/Cargando.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { obtenerServicio } from '../services/servicios.service.js'
import { mensajeDeError } from '../utils/errores.js'

function DetalleServicio() {
  const { id } = useParams()
  const [servicio, setServicio] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerServicio(id)
      .then((datos) => setServicio(datos))
      .catch((err) => setError(mensajeDeError(err)))
      .finally(() => setCargando(false))
  }, [id])

  if (cargando) return <Cargando texto="Cargando servicio..." />
  if (error) return <MensajeError mensaje={error} />

  return (
    <article className="rounded-xl bg-white p-8 shadow">
      <h2 className="text-2xl font-semibold text-slate-800">{servicio.nombre}</h2>
      <p className="text-slate-600">{servicio.duracionMin} minutos</p>
      <p className="mt-4 text-2xl font-bold text-teal-700">${servicio.precio.toLocaleString('es-CO')}</p>
      <Link to="/servicios" className="mt-6 inline-block text-teal-700 underline">Volver al catálogo</Link>
    </article>
  )
}

export default DetalleServicio