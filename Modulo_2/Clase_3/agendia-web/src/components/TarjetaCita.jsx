function TarjetaCita({ cita, onConfirmar }) {
  const hora = new Date(cita.fechaHora).toLocaleTimeString('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Bogota',
  })

  return (
    <article className="flex items-center justify-between rounded-xl bg-white p-4 shadow">
      <div>
        <p className="font-semibold text-slate-800">{hora} · {cita.clienteNombre}</p>
        <p className="text-sm text-slate-600">Con {cita.profesional} · {cita.estado}</p>
      </div>
      {cita.estado === 'PENDIENTE' && (
        <button onClick={() => onConfirmar(cita.id)} className="rounded-lg bg-teal-700 px-3 py-1 text-white">
          Confirmar
        </button>
      )}
    </article>
  )
}

export default TarjetaCita