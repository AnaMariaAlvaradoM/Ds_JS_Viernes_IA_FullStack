import { Link } from 'react-router'

function Inicio() {
  return (
    <section className="rounded-xl bg-white p-8 shadow">
      <h2 className="text-2xl font-semibold text-slate-800">Recepción de Huellitas</h2>
      <p className="mt-2 text-slate-600">Consulta el catálogo o revisa la agenda del día.</p>
      <Link to="/servicios" className="mt-6 inline-block rounded-lg bg-teal-700 px-4 py-2 text-white">
        Ver servicios
      </Link>
    </section>
  )
}

export default Inicio