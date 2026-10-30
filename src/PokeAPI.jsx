import { useState } from 'react'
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

function PokeAPI() {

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

                    <div class="tela_visor"><img src={code_gif} alt="Code Gif" /></div> 
                </div>

                <div class="botoes">
                    <div class="botaoverm"></div>
                    <div class="botaoazul"></div>
                </div>

                <div class="pesquisa">
                    <div class="botaopesq"><img src={magnifyingGlass} alt="Procurar" /></div>
                    <div class="barrapesq"><input class="inputpesquisa" type="text" name="pesquisa" id="" placeholder="Nome ou ID do Pokemon"/></div>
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
        
            </div>


        </div>




    </>
)
}

export default PokeAPI
