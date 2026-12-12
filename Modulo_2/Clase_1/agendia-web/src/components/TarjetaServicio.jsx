function TarjetaServicio({ servicio }) {
  const precio = servicio.precio.toLocaleString('es-CO')

  return (
    <article className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-semibold text-slate-800">{servicio.nombre}</h2>
      <p className="text-slate-600">{servicio.duracionMin} minutos</p>
      {servicio.activo ? (
        <p className="mt-4 text-2xl font-bold text-teal-700">${precio}</p>
      ) : (
        <p className="mt-4 font-semibold text-rose-600">No disponible por ahora</p>
      )}
    </article>
  )
}

export default TarjetaServicio