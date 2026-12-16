import animals from '../animals.js'
import Animal from '../components/Animal.jsx'

function HomePage() {
  return (
    <main className="page">
      <h1 className="page-title">Zoo App</h1>
      <section className="animal-grid" aria-label="Dieren in de dierentuin">
        {animals.map((animal) => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </section>
    </main>
  )
}

export default HomePage
