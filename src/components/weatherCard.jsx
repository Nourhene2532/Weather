import React from 'react'
import "../styles/card.css"
export default function weatherCard({city, temperature,icon}){
    return(
        <div className='weather-card'>
            <h3>{city}</h3>
            <p>{temperature}</p>
            <img src={icon} alt ="ceci est une icone"/>
        </div>
    )
}