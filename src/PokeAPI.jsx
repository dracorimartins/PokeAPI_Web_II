import { useState,useEffect} from 'react'
/* DEIXAR PRA VER O TEMPLATE */
/* 
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg' 
*/
import IF_gif from './assets/IF_gif.gif'
import magnifyingGlass from './assets/magnifying-glass.png'
import './PokeAPI.css'


function PokeAPI() {
    const [nome, setNome] = useState('')
    const [pokemon, setPokemon] = useState((null))
    const [erroBusca, setErroBusca] = useState('')
    const [pokelist, setPokelist] = useState(([]))
    const [page, setPage] = useState(0)
    const [listaStatsPokemon, setListaStatsPokemon] = useState(([]))
    const [tipoSelecionado, setTipoSelecionado] = useState('all')
    const [paginaTipo, setPaginaTipo] = useState(0)
    const [totalResultados, setTotalResultados] = useState(0)
    const [totalPokemon, setTotalPokemon] = useState(0)


    function buscarLista() {
            fetch(`https://pokeapi.co/api/v2/pokemon/?offset=${page}&limit=10`)
            .then(response =>  (response.json()))
            .then(data => buscarStats(data.results))
            .catch(error => console.error(error))
    }

    function buscarPokemon() {
        const nomePesquisado = nome.trim().toLowerCase()
        if (!nomePesquisado) {
            setErroBusca('Digite o nome ou ID de um Pokémon.')
            return
        }

        setErroBusca('')
        fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nomePesquisado)}`)
            .then(response => {
                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error('Pokémon não encontrado. Verifique o nome e tente novamente.')
                    }
                    throw new Error(`Não foi possível buscar o Pokémon (erro ${response.status}).`)
                }
                return  (response.json())
            })
            .then(data => setPokemon(data))
            .catch(error => {
                setErroBusca(error.message)
                console.error(error)
            })
    }

    function destacarPokemon(pokemonSelecionado) {
        setErroBusca('')
        fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonSelecionado.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Falha ao carregar o Pokémon: ${response.status}`)
                }
                return (response.json())
            })
            .then(data => setPokemon(data))
            .catch(error => console.error(error))
    }

    function buscarStats(lista) {
    
            for (let i = 0; i < lista.length; i++) {
                fetch(`https://pokeapi.co/api/v2/pokemon/${lista[i].name}`)
                    .then(response => (response.json()))
                    .then(data => {
                        setListaStatsPokemon(listaStatsPokemon => [...listaStatsPokemon, data])
                    })
                    .catch(error => console.error(error))
                }
    }

    function buscarStatsTypes(lista) {
            lista.forEach(item => {
                fetch(`https://pokeapi.co/api/v2/pokemon/${item.pokemon.name}`)
                    .then(response => (response.json()))
                    .then(data => {
                        setListaStatsPokemon(listaStatsPokemon => [...listaStatsPokemon, data])
                    })
                    .catch(error => console.error(error))
            })
    }

    function buscartype(type) {
        fetch(`https://pokeapi.co/api/v2/type/${type}?limit=10`)
            .then(response => response.json())
            .then(data => buscarStatsTypes(data.pokemon))
            .catch(error => console.error(error))
    }

    function paginaanterior() {
        if (tipoSelecionado !== 'all') {
            setPaginaTipo(paginaAtual => Math.max(paginaAtual - 1, 0))
            return
        }

        setListaStatsPokemon([])
        setPage(prevPage => Math.max(prevPage - 10, 0))
    }

    function proximapagina() {
        const totalPaginas = Math.ceil(totalResultados / 10)

        if (tipoSelecionado !== 'all') {
            setPaginaTipo(paginaAtual => Math.min(paginaAtual + 1, totalPaginas - 1))
            return
        }

        if (page + 10 < totalPokemon) {
            setListaStatsPokemon([])
            setPage(prevPage => prevPage + 10)
        }
    }

    function selecionarTipo(type) {
        setTipoSelecionado(type)
        setPaginaTipo(0)
        setListaStatsPokemon([])

        if (type === 'all') {
            setTotalResultados(totalPokemon)
            if (page === 0) {
                buscarLista()
            } else {
                setPage(0)
            }
            return
        }

        fetch(`https://pokeapi.co/api/v2/type/${type}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Falha ao carregar o tipo ${type}: ${response.status}`)
                }
                return response.json()
            })
            .then(data => {
                setTotalResultados(data.pokemon.length)
                buscartype(type)
            })
            .catch(error => console.error(error))
    }


    useEffect(() => {
        buscarLista()
    }, [page])

    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon/?offset=0&limit=1')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Falha ao carregar a quantidade de Pokémon: ${response.status}`)
                }
                return response.json()
            })
            .then(data => {
                setTotalPokemon(data.count)
                setTotalResultados(data.count)
            })
            .catch(error => console.error(error))
    }, [])

    const totalPaginas = Math.ceil(totalResultados / 10)
    const paginaAtual = tipoSelecionado === 'all' ? Math.floor(page / 10) : paginaTipo
    const pokemonVisiveis = tipoSelecionado === 'all'
        ? listaStatsPokemon.slice(0, 10)
        : listaStatsPokemon.slice(paginaTipo * 10, paginaTipo * 10 + 10)


return (
    <>
        <div class="pokedex">
{/*             
            ////////////////////////////////////////////////////////////////////////////////////////////////////////
            [LADO ESQUERDO DA POKEDEX]
            //////////////////////////////////////////////////////////////////////////////////////////////////////// 
*/}
            <div class="esqbg"> 
            

            <a href="https://portal.ifpe.edu.br/jaboatao/" target="_blank" rel="noopener noreferrer">
                <div class="circinza">
                    
                    <div class="ciraqua"><img src={IF_gif} alt="IF Gif" /></div>
                </div>
            </a>

            <div class="esqint">
                <div class="visor">
                    {/* SOMENTE VISUAL */}
                    <div class="pontosverm">
                        <div class="verm1"></div>
                        <div class="verm2"></div>
                    </div>

                    <div className="tela_visor">
                        {pokemon && (
                            <img
                                src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default || ''}
                                alt={pokemon.name}
                            />
                        )}
                    </div>
                </div>

                <div class="botoes">
                    <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer">
                        <div class="botaoverm">POKEAPI</div>
                    </a>
                    <a href="https://github.com/dracorimartins/PokeAPI_Web_II" target="_blank" rel="noopener noreferrer">
                        <div class="botaoazul">GITHUB</div>
                    </a>
                </div>

                <div class="pesquisa">
                    <div class="botaopesq" onClick={buscarPokemon}><img src={magnifyingGlass} alt="Procurar" /></div>
                    <div class="barrapesq"><input class="inputpesquisa" type="text" name="pesquisa" value={nome} onChange={input => setNome(input.target.value)} onKeyDown={e => e.key === 'Enter' && buscarPokemon()} placeholder="Nome ou ID do Pokemon"/></div>
                </div>

            </div>

            {/* SOMENTE VISUAL */}
            <div class="esferas"> 
                <div class="esfr"> 
                </div>
                <div class="esfy"> 
                </div>
                <div class="esfg"> 
                </div>
            </div>
            </div>

{/*             
            ////////////////////////////////////////////////////////////////////////////////////////////////////////
            [LADO DIREITO DA POKEDEX]
            //////////////////////////////////////////////////////////////////////////////////////////////////////// 
*/}

            <div class="dirbg"> 
                <div className="telastats">
                    {erroBusca ? (
                        <div role="alert">{erroBusca}</div>
                    ) : pokemon && (
                        <>
                            <div className="telastats-identificacao">
                                <strong>#{pokemon.id}</strong>
                                <strong>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</strong>
                            </div>
                            <div className="telastats-medidas">
                                <span>Altura: {pokemon.height / 10} m</span>
                                <span>Peso: {pokemon.weight / 10} kg</span>
                            </div>
                            <div className="telastats-habilidades">
                                Habilidades: {pokemon.abilities.map(({ ability }) => ability.name).join(', ')}
                            </div>
                        </>
                    )}
                </div>
                

                <div class="lista">
                    {pokemonVisiveis.map((pokemon, index) => {
                        const tipos = `(${pokemon.types.map(({ type }) => type.name).join(' / ')})`
                        const tamanhoFonteTipos = Math.min(12, 150 / tipos.length)

                        return (
                            <div
                                className={`local${index + 1}`}
                                id="itemlista"
                                key={pokemon.id}
                                onClick={() => destacarPokemon(pokemon)}
                            >
                                <img
                                    src={pokemon.sprites?.other?.['official-artwork']?.front_default}
                                    alt={pokemon.name}
                                />
                                <span>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</span>
                                <span className="pokemon-card-types" style={{ fontSize: `${tamanhoFonteTipos}px` }}>
                                    {tipos}
                                </span>
                            </div>
                        )
                    })}
                </div>

                <div className="paginacao">
                    <div className="paginacao-anterior">
                        <button type="button" onClick={paginaanterior} disabled={paginaAtual === 0}>
                            Página anterior
                        </button>
                    </div>
                    <div className="paginacao-contador">
                        {totalPaginas === 0 ? 0 : paginaAtual + 1} de {totalPaginas}
                    </div>
                    <div className="paginacao-proxima">
                        <button
                            type="button"
                            onClick={proximapagina}
                            disabled={paginaAtual + 1 >= totalPaginas}
                        >
                            Próxima página
                        </button>
                    </div>
                </div>

                <div class="botaosort">
                    <div className='nometype'>TIPO:</div>
                    <div className='inputtype'>
                        <select name="" id="" onChange={e => selecionarTipo(e.target.value)}>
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
