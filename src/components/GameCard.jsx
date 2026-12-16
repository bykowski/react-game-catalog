
function GameCard({ game }) {
  return (
    <div className="game-card">
      <img
        src={game.image}
        alt={game.title}
        className="game-card-image"
      />

      <div className="game-card-content">
        <h3 className="game-card-title">
          {game.title}
        </h3>

        <span className="game-card-genre">
          {game.genre}
        </span>

        <p className="game-card-price">
          {game.price} zł
        </p>

        <p className="game-card-description">
          {game.description}
        </p>
      </div>
    </div>
  );
}

export default GameCard;
