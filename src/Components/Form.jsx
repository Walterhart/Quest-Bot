import { useState } from "react";
import ReccomendGameField from "./ReccomendGameField";
import GameGenreSection from "./GameGenreSection";
import { getGameRecommendationsMistral } from "../../ai";
import Loading from "./Loading";

function Form() {
  const [genres, setGenres] = useState([]);
  const [recommendations, setRecommendations] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (formData) => {
    const genre = formData.get("genre").trim();

    if (genre === "") {
      setError("Please enter a genre.");
      return;
    }
    if (genres.includes(genre)) {
      setError(`"${genre}" is already added.`);
      return;
    }
    setGenres((prevGenres) => [...prevGenres, genre.trim()]);
    setError(null);
  };

  async function getGame() {
    try {
      setRecommendations("");
      setIsLoading(true);
      const gameMarkdown = await getGameRecommendationsMistral(genres);
      setRecommendations(gameMarkdown);
      setGenres([]);
      setError(null);
    } catch (error) {
      console.error("Error in getGame:", error);
      setError("Failed to fetch game recommendations. Please try again.");
    } finally {
      setIsLoading(false);
    }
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

      {error ? <p className="error-message">{error}</p> : null}

      {genres.length > 0 ? (
        <GameGenreSection genres={genres} fetchGameRecommendations={getGame} />
      ) : null}
      {isLoading ? <Loading /> : null}
      {recommendations ? (
        <ReccomendGameField recommendations={recommendations} />
      ) : null}
    </div>
  );
}

export default Form;
