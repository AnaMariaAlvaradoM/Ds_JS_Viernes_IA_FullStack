import { NavLink } from 'react-router'
import { useSesion } from '../context/SesionContext.jsx'

function Encabezado() {
  const { usuario, salir } = useSesion()
  const estiloEnlace = ({ isActive }) =>
    isActive ? 'font-semibold text-teal-700 underline' : 'text-slate-600'

  return (
    <header className="mb-8">
      <h1 className="text-3xl text-teal-700">Huellitas Spa Canino</h1>
      <p className="text-slate-600">Servicios para consentir a tu perro</p>
      <nav className="mt-4 flex gap-6">
        <NavLink to="/" className={estiloEnlace}>Inicio</NavLink>
        <NavLink to="/servicios" className={estiloEnlace}>Servicios</NavLink>
        <NavLink to="/citas" className={estiloEnlace}>Agenda</NavLink>
        {usuario ? (
          <span className="ml-auto text-slate-600">
            Hola, {usuario.nombre} ·{' '}
            <button onClick={salir} className="text-teal-700 underline">Salir</button>
          </span>
        ) : (
          <NavLink to="/ingresar" className={estiloEnlace}>Ingresar</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Encabezado