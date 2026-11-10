import { useState,useEffect} from 'react'
/* DEIXAR PRA VER O TEMPLATE */
/* 
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg' 
*/
/* DEIXAR PRA VER O TEMPLATE */
import IF_gif from './assets/IF_gif.gif'
import code_gif from './assets/code gif.gif'
import magnifyingGlass from './assets/magnifying-glass.png'
import './PokeAPI.css'

/** @typedef {import('./types/Pokemon').Pokemon} Pokemon */

function PokeAPI() {
    const [nome, setNome] = useState('')
    const [pokemon, setPokemon] = useState(/** @type {Pokemon | null} */ (null))
    const [pokelist, setPokelist] = useState(/** @type {Pokemon[]} */ ([]))
    const [page, setPage] = useState(0)
    const [listaStatsPokemon, setListaStatsPokemon] = useState(/** @type {Pokemon[]} */ ([]))

    function buscarLista() {
            fetch(`https://pokeapi.co/api/v2/pokemon/?offset=${page}&limit=10`)
            .then(response =>  (response.json()))
            .then(data => buscarStats(data.results))
            .catch(error => console.error(error))
    }

    function buscarPokemon() {
        fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
            .then(response => /** @type {Promise<Pokemon>} */ (response.json()))
            .then(data => setPokemon(data))
            .catch(error => console.error(error))
    }

    function buscarStats(lista) {
                for (let i = 0; i < lista.length; i++) {
                    fetch(`https://pokeapi.co/api/v2/pokemon/${lista[i].name}`)
                        .then(response => /** @type {Promise<Pokemon>} */ (response.json()))
                        .then(data => {
                            listaStatsPokemon.push(data)
                            console.log(listaStatsPokemon[i])
            })
        }
    }


    useEffect(() => {
        buscarLista()
    }, [page])


return (
    <>
        <div class="pokedex">
            <div class="esqbg"> 
            

            <div class="circinza">
                <div class="ciraqua"><img src={IF_gif} alt="IF Gif" /></div>
            </div>

            <div class="esqint">
                <div class="visor">
                    <div class="pontosverm">
                        <div class="verm1"></div>
                        <div class="verm2"></div>
                    </div>

                    <div class="tela_visor"><img src={pokemon?.sprites?.other?.['official-artwork']?.front_default || code_gif} alt={pokemon?.name || "Code Gif"} /></div> 
                </div>

                <div class="botoes">
                    <div class="botaoverm">NOME/ID</div>
                    <div class="botaoazul">TIPO</div>
                </div>

                <div class="pesquisa">
                    <div class="botaopesq" onClick={buscarPokemon}><img src={magnifyingGlass} alt="Procurar" /></div>
                    <div class="barrapesq"><input class="inputpesquisa" type="text" name="pesquisa" value={nome} onChange={input => setNome(input.target.value)} onKeyDown={e => e.key === 'Enter' && buscarPokemon()} placeholder="Nome ou ID do Pokemon"/></div>
                </div>

            </div>

            <div class="esferas"> 
                <div class="esfr"> 
                </div>
                <div class="esfy"> 
                </div>
                <div class="esfg"> 
                </div>
            </div>
            </div>

            <div class="dirbg"> 
                <div class="telastats">{pokemon?.name}</div>

                <div class="lista">
                    <div class='local1' id='itemlista'></div>
                    <div class='local2' id='itemlista'></div>
                    <div class='local3' id='itemlista'></div>
                    <div class='local4' id='itemlista'></div>
                    <div class='local5' id='itemlista'></div>
                    <div class='local6' id='itemlista'></div>
                    <div class='local7' id='itemlista'></div>
                    <div class='local8' id='itemlista'></div>
                    <div class='local9' id='itemlista'></div>
                    <div class='local10'id='itemlista'></div>
                </div>

                <div class="botaosort">
                    <div className='nometype'>TIPO:</div>
                    <div className='inputtype'>
                        <select name="" id="">
                            <option value="all">Todos</option>
                            <option value="normal">Normal</option>
                            <option value="fire">Fogo</option>
                            <option value="water">Água</option>
                            <option value="electric">Elétrico</option>
                            <option value="grass">Planta</option>
                            <option value="ice">Gelo</option>
                            <option value="fighting">Lutador</option>
                            <option value="poison">Veneno</option>
                            <option value="ground">Terra</option>
                            <option value="flying">Voador</option>
                            <option value="psychic">Psíquico</option>
                            <option value="bug">Inseto</option>
                            <option value="rock">Pedra</option>
                            <option value="ghost">Fantasma</option>
                            <option value="dragon">Dragão</option>
                            <option value="dark">Sombrio</option>
                            <option value="steel">Aço</option>
                            <option value="fairy">Fada</option>
                        </select>
                    </div>
                </div>

                </div>
            </div>



    </>
)
}

export default PokeAPI
