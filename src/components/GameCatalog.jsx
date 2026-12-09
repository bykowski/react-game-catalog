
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
        {filteredGames.map((game) => (
          <div
            className="col-12 col-md-6 col-lg-4"
            key={game.id}
          >
            <GameCard game={game} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GameCatalog;
