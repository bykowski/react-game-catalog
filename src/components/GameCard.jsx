function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary">Szczegóły</button>
<<<<<<< Updated upstream
=======
        <p className="game-card-genre">{game.genre}</p>
        <p className="game-card-price">Cena: {game.price} zł</p>
        <img src={game.image} className="game-card-image"></img>
        <p className="game-card-description">{game.description}</p>
>>>>>>> Stashed changes
      </div>
    </div>
  );
}

export default GameCard;
