import { useState } from "react";

export default function Pokemon() {
    let [nome, setNome] = useState('')
    let [pokemon, setPokemon] = useState({})

    function buscarPokemon(){
        fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
        .then(response => response.json())
        .then(data => setPokemon(data))
        .catch(error => console.error(error))
}

    return (    
        <>
            <input type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="enter pokemon name" name="" id="" />
            <button onClick={buscarPokemon}>click me</button>

            <p>{pokemon.name}</p>
            <img src={pokemon.sprites?.front_default} alt={pokemon.name} />

        </>
    )
}