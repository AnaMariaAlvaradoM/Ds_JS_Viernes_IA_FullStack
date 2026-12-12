import { NavLink } from 'react-router'

function Encabezado() {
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
      </nav>
    </header>
  )
}

export default Encabezado