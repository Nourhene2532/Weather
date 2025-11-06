import React from 'react'

export default function Header(){
    const stylebizerte={backgroundColor:"green",
        color:"white",
        boxShadow:"2px 2px 2px black"
     }
    const styleSousse={backgroundColor:"blue",
        color:"white",
        boxShadow:"2px 2px 2px black"}
    
    return(
        <div>
            <h1> My weather App</h1>
            <h2> 14/10/2025</h2>
            <h3 style>{weather.ville}</h3>
        </div>
    )
}