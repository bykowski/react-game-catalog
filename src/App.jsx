
import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  return (
    <div className="container py-4">
      <header className="app-header">
        <h1 className="app-title">
          🎮 GAME ZONE
        </h1>

        <p className="app-subtitle">
          Odkryj swój świat gier!
        </p>
      </header>

      <main>
        <GameCatalog games={games} />
      </main>

      <footer className="app-footer">
        Projekt zespołowy · React + Bootstrap
      </footer>
    </div>
  );
}

export default App;
