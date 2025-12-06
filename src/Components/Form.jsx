import React, { useEffect, useState } from "react";
import ReccomendGameField from "./ReccomendGameField";
import GameGenreSection from "./GameGenreSection";
import { getGameRecommendationsMistral } from "../../ai";

function Form() {
  const [genres, setGenres] = useState([]);
  const [recommendations, setRecommendations] = useState("");

  const handleSubmit = (formData) => {
    const genre = formData.get("genre").trim();

    if (genre === "") return;
    if (genres.includes(genre)) return;
    setGenres((prevGenres) => [...prevGenres, genre.trim()]);
  };

  async function getGame() {
    const gameMarkdown = await getGameRecommendationsMistral(genres);
    setRecommendations(gameMarkdown);
  }

  return (
    <div>
      <form action={handleSubmit} className="add-game-form">
        <input
          type="text"
          placeholder="e.g. RPG, Action, Adventure"
          aria-label="Add game genre"
          name="genre"
        />
        <button type="submit">Submit</button>
      </form>

      {genres.length > 0 ? (
        <GameGenreSection genres={genres} fetchGameRecommendations={getGame} />
      ) : null}
      {recommendations ? (
        <ReccomendGameField recommendations={recommendations} />
      ) : null}
    </div>
  );
}

export default Form;
