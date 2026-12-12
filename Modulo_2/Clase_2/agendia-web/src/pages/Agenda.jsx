import { useEffect, useState } from 'react'
import TarjetaCita from '../components/TarjetaCita.jsx'
import Cargando from '../components/Cargando.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { listarCitas, cambiarEstadoCita } from '../services/citas.service.js'
import { mensajeDeError } from '../utils/errores.js'

function Agenda() {
  const [citas, setCitas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listarCitas()
      .then((datos) => setCitas(datos))
      .catch((err) => setError(mensajeDeError(err)))
      .finally(() => setCargando(false))
  }, [])

  function confirmar(id) {
    cambiarEstadoCita(id, 'CONFIRMADA')
      .then((actualizada) => setCitas(citas.map((c) => (c.id === actualizada.id ? actualizada : c))))
      .catch((err) => setError(mensajeDeError(err)))
  }

  if (cargando) return <Cargando texto="Cargando la agenda..." />
  if (error) return <MensajeError mensaje={error} />

  return (
    <section className="grid gap-4">
      <h2 className="text-2xl font-semibold text-slate-800">Agenda</h2>
      {citas.map((cita) => (
        <TarjetaCita key={cita.id} cita={cita} onConfirmar={confirmar} />
      ))}
    </section>
  )
}

export default Agenda