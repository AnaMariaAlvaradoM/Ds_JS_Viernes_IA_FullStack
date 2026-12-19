import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router'

function FichaLibro() {
  const { id } = useParams()
  return <h1>Ficha del libro {id}</h1>
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Portada</Link> · <Link to="/libros/7">Libro 7</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Biblioteca del barrio</h1>} />
        <Route path="/libros/:id" element={<FichaLibro />} />
        <Route path="*" element={<h1>Esa página no existe</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App