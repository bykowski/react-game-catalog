
import { useState } from "react";
import GameCard from "./GameCard";
import SearchBar from "./SearchBar";

function GameCatalog({ games }) {
  const [searchText, setSearchText] = useState("");

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <section className="game-catalog">

      <h2>Dostępne gry</h2>

      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
      />

      <div className="game-list row g-4">

        {filteredGames.map((game) => (
          <div className="col-12 col-sm-6 col-lg-4" key={game.id}>
            <GameCard game={game} />
          </div>
        ))}

      </div>

      {filteredGames.length === 0 && (
        <p className="text-center mt-4">
          Nie znaleziono żadnych gier.
        </p>
      )}

    </section>
  );
}

export default GameCatalog;
