
import { useState } from "react";

import { games } from "./data/games";
import GameCard from "./components/GameCard";
import GameCatalog from "./components/GameCatalog";
import SearchBar from "./components/SearchBar";

function App() {
  const [searchText, setSearchText] = useState("");

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="app">

      <header className="app-header">
        <h1 className="app-title">
          🎮 Game Catalog
        </h1>

        <p>Znajdź swoją ulubioną grę!</p>
      </header>

      <main className="container">

        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
        />

        <GameCatalog games={filteredGames} />

      </main>

      <footer className="app-footer">
        Game Catalog © 2026
      </footer>

    </div>
  );
}

export default App;
