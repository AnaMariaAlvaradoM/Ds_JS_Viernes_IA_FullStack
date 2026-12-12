import TarjetaServicio from './TarjetaServicio.jsx'

function ListaServicios({ servicios }) {
  return (
    <section className="grid gap-6 sm:grid-cols-2">
      {servicios.map((servicio) => (
        <TarjetaServicio key={servicio.id} servicio={servicio} />
      ))}
    </section>
  )
}

export default ListaServicios