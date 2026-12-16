
import { useState } from "react";
import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

function GameCatalog({ games }) {
  const [searchText, setSearchText] = useState("");

  // Filtrowanie gier po tytule
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="game-catalog">
      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
      />

      <div className="row game-list">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={game.id}
            >
              <GameCard game={game} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center no-games">
            <h3>Nie znaleziono gier 😕</h3>
            <p>Spróbuj wpisać inną nazwę.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GameCatalog;
