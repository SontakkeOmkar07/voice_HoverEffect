// import React from 'react'
import './Pokemon.css';

export const PokemonCards = ({ pokemonData }) => {

    // pokemon hover sound

    const playSound = () => {

        const soundUrl = `https://play.pokemonshowdown.com/audio/cries/src/${pokemonData.name.toLowerCase()}.wav`;//wav

        const audio = new Audio(soundUrl);

        audio.play().catch((error) => console.error("Audio play error:", error));



    };
    console.log(playSound);

    return (
        <li className='pokemon-card' onClick={playSound} onMouseEnter={playSound} >
            <figure >

                <img src={pokemonData.sprites.other.dream_world.front_default}
                    alt={pokemonData.name}
                    className='pokemon-image'
                />

            </figure>
            <h1 className='pokemon-name'>{pokemonData.name}</h1>
            <div className='pokemon-info pokemon-highlight'>
                <p>
                    {pokemonData.types.map((curType) => curType.type.name)}


                </p>
            </div>
            <div className='grid-three-cols'>
                <p className='pokemon-info'>
                    <span>Height:</span> {pokemonData.height}
                </p>
                <p className='pokemon-info'>
                    <span>Weight:</span> {pokemonData.weight}
                </p>
                <p className='pokemon-info'>
                    <span>Speed:</span> {pokemonData.stats[5].base_stat}
                </p>
            </div>

            <div className='grid-three-cols'>
                <div className='pokemon-info'>
                    <p>{pokemonData.base_experience}</p>
                    <span>Experience:</span>
                </div>
                <div className='pokemon-info'>
                    <p>{pokemonData.stats[1].base_stat}</p>
                    <span>Attack:</span>
                </div>
                <div className='pokemon-info'>
                    <p>{pokemonData.abilities.map((abilitieInfo) => abilitieInfo.ability.name)
                        .slice(0, 1)
                        .join(", ")
                    }</p>
                    <span>Abilities: </span>
                </div>
            </div>
        </li>
    )
}

