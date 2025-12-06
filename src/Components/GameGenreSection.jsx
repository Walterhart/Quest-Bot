import { IoClose } from 'react-icons/io5';


export default function GameGenreSection(props) {

  const gameGenreList = props.genres.map((genre, index) => (
    <li key={index}>
      <div className="genre-item">
        <span className="genre-text">{genre}</span>
        <button 
          className="remove-genre-btn" 
          onClick={() => props.removeGenre(index)}  
          aria-label={`Remove ${genre} genre`} 
          title={`Remove ${genre} genre`}
        >
          <IoClose />
        </button>
      </div>
    </li>
  ));

  return (
    <section>
      <h2>Game Genres:</h2>
      <ul className="games-list" aria-live="polite">
        {gameGenreList}
      </ul>
      {props.genres.length > 3 ? (
        <div className="get-game-container">
          <div>
            <h3>Ready for a reccomended game?</h3>
            <p>Generate a game recommendation from your list of genres.</p>
          </div>
          <button onClick={() => props.fetchGameRecommendations()}>
            Get a game recommendation
          </button>
        </div>
      ) : null}
    </section>
  );
}
