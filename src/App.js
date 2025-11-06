import React from "react";
import WeatherFormExample from "./components/WeatherFormExample";
import WeatherObjectExample from "./components/WeatherObjectExample";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "40px", textAlign: "center" }}>
      <h1 style={{ color: "#0078D7" }}>🌦️ Application Météo</h1>

      {/* Formulaire interactif */}
      <div style={{ marginBottom: "50px" }}>
        <h2>Modifier la météo</h2>
        <WeatherFormExample />
      </div>

      {/* Exemple d'objet météo avec useState */}
      <div>      
        <WeatherObjectExample />
      </div>
    </div>
  );
}
