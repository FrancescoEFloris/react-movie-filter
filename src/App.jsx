import React, { useState, useEffect } from "react";
import films from "./data/films.js";

function App() {
  const [genereSelezionato, setGenereSelezionato] = useState("");
  const [filmFiltrati, setFilmFiltrati] = useState(films);

  useEffect(() => {
    if (genereSelezionato === "") {
      setFilmFiltrati(films)
    } else {
      const filtroFilm = films.filter((film) => film.genre === genereSelezionato)
      setFilmFiltrati(filtroFilm);
    };
  }, [genereSelezionato]);

  const resetFiltro = () => {
    setGenereSelezionato("");
  }
  const handlerFiltroFilm = (event) => {
    setGenereSelezionato(event.target.value);
  }


  return <div>
    <select value={genereSelezionato} onChange={handlerFiltroFilm}>
      <option value="" disabled>Tutti</option>
      <option value="Fantascienza">Fantascienza</option>
      <option value="Thriller">Thriller</option>
      <option value="Romantico">Romantico</option>
      <option value="Azione">Azione</option>
    </select>
    <button onClick={resetFiltro}>Reset Filtri</button>
    <hr />
    <ul>
      {filmFiltrati.map((film) =>
        <li key={crypto.randomUUID()}>
          <h2>{film.title}</h2>
          <p>{film.genre}</p>
        </li>
      )}
    </ul>
  </div>;
}
export default App;