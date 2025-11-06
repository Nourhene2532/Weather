import React, { useState } from "react";
import styles from "../Style/WeatherFormExample.module.css"

export default function WeatherFormExample() {
    const[weather, setWeather]= useState({
        city:"tunis",
        temperature:25,
        condition:"Ensolleillé",
    });
    const handleChange =(e) =>{
        const {name,value}= e.target;
        setWeather((prev)=>({
            ...prev,
            [name]:value,
        }));
    }
    const resetWeather =() =>{
        setWeather({
            city:"",
            temperature:"",
            condition:"",
        });
    }
  return (
    <form className={styles.form}>
      <input
        type="text"
        name="city"
        value={weather.city}
        onChange={handleChange}
        placeholder="Nom de la ville"
        className={styles.input}
      />
      <input
        type="number"
        name="temperature"
        value={weather.temperature}
        onChange={handleChange}
        placeholder="Température (°C)"
        className={styles.input}
      />

      <select
        name="condition"
        value={weather.condition}
        onChange={handleChange}
        className={styles.select}
      >
        <option value="Ensoleillé">Ensoleillé</option>
        <option value="Pluvieux">Pluvieux</option>
        <option value="Nuageux">Nuageux</option>
        <option value="Orageux">Orageux</option>
      </select>

      <button
        type="button"
        onClick={resetWeather}
        className={styles.resetWeather}
      >
        Réinitialiser
      </button>
    </form>

    
    
  )
}

