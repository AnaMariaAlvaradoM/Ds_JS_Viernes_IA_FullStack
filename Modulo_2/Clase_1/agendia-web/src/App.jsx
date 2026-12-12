import Encabezado from './components/Encabezado.jsx'
import ListaServicios from './components/ListaServicios.jsx'
import { servicios } from './data/servicios.js'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <Encabezado />
      <ListaServicios servicios={servicios} />
    </main>
  )
}

export default App