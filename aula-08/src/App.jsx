import Card from './components/Card.jsx'

function App () {
  const pokemons = [
    {
      id: 1, 
      nome: "Pikachu", 
      tipo: "Elétrico",
      imagem: "pikachu.png"
    }, 
    {
      id: 2, 
      nome: "Charizard", 
      tipo: "Fogo",
      imagem: "charizard.png"
    }, 
    {
      id: 3, 
      nome: "Bulbasaur", 
      tipo: "Duplo",
      imagem: "bulbasaur.png"
    }, 
  ]
  return (
    <>
    {pokemons.map((pokemon) =>
      <Card 
        key={pokemon.id}
        nome={pokemon.nome}
        tipo={pokemon.tipo}
        imagem={pokemon.imagem}
        />
    )}
    </>
  )
}

export default App 