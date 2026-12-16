import { useNavigate } from 'react-router'

function Animal({ animal }) {
  const navigate = useNavigate()

  return (
    <button
      className="animal-card"
      type="button"
      onClick={() => navigate(`/animal/${animal.id}`)}
      aria-label={`Bekijk details van ${animal.name}`}
    >
      <img src={animal.imageUrl} alt={animal.name} />
      <h2>{animal.name}</h2>
      <p>{animal.description}</p>
    </button>
  )
}

export default Animal
