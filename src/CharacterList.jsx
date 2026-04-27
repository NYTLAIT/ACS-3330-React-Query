import { useQuery } from '@tanstack/react-query'

function CharacterList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['characters'],
    queryFn: () =>
      fetch('https://rickandmortyapi.com/api/character')
        .then(res => res.json())
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>
  if (!data) return <p>No data found.</p>

  return (
    <ul>
      {data.results.map(character => (
        <li key={character.id}>
          <img src={character.image} alt={character.name} width={50} />
          {character.name} — {character.status}
        </li>
      ))}
    </ul>
  )
}

export default CharacterList