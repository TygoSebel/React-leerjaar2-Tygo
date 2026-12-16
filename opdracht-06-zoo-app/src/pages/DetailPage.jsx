import { useNavigate, useParams } from 'react-router'
import animals from '../animals.js'

function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const animal = animals.find((item) => String(item.id) === id)

  if (!animal) {
    return (
      <main className="page not-found">
        <h1>Dier niet gevonden</h1>
        <button className="back-button" type="button" onClick={() => navigate('/')}>
          Terug naar overzicht
        </button>
      </main>
    )
  }

  return (
    <main className="page">
      <article className="detail-card">
        <img src={animal.imageUrl} alt={animal.name} />
        <h1>{animal.name}</h1>
        <p className="detail-fact">Leefomgeving: {animal.habitat}</p>
        <p className="detail-fact">Dieet: {animal.diet}</p>
        <p className="detail-description">Beschrijving: {animal.description}</p>
        <button className="back-button" type="button" onClick={() => navigate('/')}>
          Terug
        </button>
      </article>
    </main>
  )
}

export default DetailPage
