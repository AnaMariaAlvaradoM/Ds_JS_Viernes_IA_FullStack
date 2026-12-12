import { Routes, Route } from 'react-router'
import Encabezado from './components/Encabezado.jsx'
import Inicio from './pages/Inicio.jsx'
import Servicios from './pages/Servicios.jsx'
import DetalleServicio from './pages/DetalleServicio.jsx'
import Agenda from './pages/Agenda.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <Encabezado />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/:id" element={<DetalleServicio />} />
        <Route path="/citas" element={<Agenda />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </main>
  )
}

export default App