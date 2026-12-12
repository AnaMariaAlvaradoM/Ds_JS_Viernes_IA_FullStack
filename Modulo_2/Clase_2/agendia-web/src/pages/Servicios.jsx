import { useEffect, useState } from 'react'
import ListaServicios from '../components/ListaServicios.jsx'
import Cargando from '../components/Cargando.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { listarServicios } from '../services/servicios.service.js'
import { mensajeDeError } from '../utils/errores.js'

function Servicios() {
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listarServicios()
      .then((datos) => setServicios(datos))
      .catch((err) => setError(mensajeDeError(err)))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <Cargando texto="Cargando servicios..." />
  if (error) return <MensajeError mensaje={error} />

  return <ListaServicios servicios={servicios} />
}

export default Servicios