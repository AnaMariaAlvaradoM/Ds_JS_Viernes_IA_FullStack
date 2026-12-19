import { Navigate } from 'react-router'
import { useSesion } from '../context/SesionContext.jsx'
import Cargando from './Cargando.jsx'

function RutaPrivada({ children }) {
  const { usuario, revisando } = useSesion()

  if (revisando) return <Cargando texto="Revisando tu sesión..." />
  if (!usuario) return <Navigate to="/ingresar" replace />
  return children
}

export default RutaPrivada