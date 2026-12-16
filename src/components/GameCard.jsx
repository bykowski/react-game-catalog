
function GameCard({ game }) {
  return (
    <div className="game-card card h-100">

      <img
        src={game.image}
        alt={game.title}
        className="game-card-image card-img-top"
      />

      <div className="card-body">

        <h3 className="game-card-title">
          {game.title}
        </h3>

        <p className="game-card-genre">
          Gatunek: {game.genre}
        </p>

        <p className="game-card-description">
          {game.description}
        </p>

        <div className="game-card-footer d-flex justify-content-between align-items-center">

          <span className="game-card-year">
            {game.year}
          </span>

          <strong className="game-card-price">
            {Number(game.price).toFixed(2)} zł
          </strong>

        </div>

      </div>
    </div>
  );
}

export default GameCard;
