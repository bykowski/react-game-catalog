import GameCard from "./GameCard";

function GameCatalog({ games }) {
  return (
    <section className="game-catalog">

      <h2>Dostępne gry</h2>

      <div className="game-list">

        {games.length > 0 ? (
          games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
            />
          ))
        ) : (
          <p>Nie znaleziono żadnych gier.</p>
        )}

      </div>
    </section>
  );
}

export default GameCatalog;
