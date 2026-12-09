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

        <p className="game-card-genre">
          Gatunek: {game.genre}
        </p>

        <p className="game-card-description">
          {game.description}
        </p>

        <div className="game-card-footer">
          <span>{game.year}</span>

          <strong className="game-card-price">
            {game.price.toFixed(2)} zł
          </strong>
        </div>

      </div>
    </div>
  );
}

export default GameCard;
