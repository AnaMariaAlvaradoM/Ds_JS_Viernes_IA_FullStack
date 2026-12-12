function Libro() {
  const paginas = 120

  return (
    <article>
      <h2>Recetas de la abuela</h2>
      <p>{paginas} páginas</p>
    </article>
  )
}

function App() {
  return (
    <main>
      <h1>Mi estantería</h1>
      <Libro />
      <Libro />
    </main>
  )
}

export default App