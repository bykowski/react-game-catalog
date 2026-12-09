import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  return (
    <div className="container py-4">
      <header className="app-header">
        <h1 className="app-title">Game Catalog</h1>
        <p className="app-subtitle">Przeglądaj naszą kolekcję gier</p>
      </header>

      <main>
        <GameCatalog games={games} />
      </main>

      <footer className="py-4 text-center text-muted small">
        Projekt zespołowy · React + Bootstrap
      </footer>
    </div>
  );
}

export default App;
