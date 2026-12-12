import { Link } from 'react-router'

function NoEncontrada() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-slate-800">Página no encontrada</h2>
      <Link to="/" className="text-teal-700 underline">Volver al inicio</Link>
    </section>
  )
}

export default NoEncontrada