import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

function GameCatalog({ games }) {
<<<<<<< Updated upstream
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  return (
    <div className="game-catalog">
      <SearchBar />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          <GameCard game={games[0]} />
=======
  const[filteredContent, setFilteredContent] = useState([])
  // TODO: doda? stan wyszukiwarki (useState)
  // TODO: przekaza? searchText i onSearchChange do SearchBar
  // TODO: wyfiltrowa? gry po tytule (filter)
  // TODO: wy?wietli? wszystkie gry zamiast jednej (map)

  function onSearchChanged(sieve){
    if (sieve==""){
      setFilteredContent(games)
    }else{
      setFilteredContent(
        games.filter(game=>
          game.title.toLowerCase().includes(sieve.toLowerCase())
        )
      )
    }
  }
return (
  <div className="game-catalog">
    <SearchBar onSearchChange={onSearchChanged} />
    <div className="row game-list g-4">
      {filteredContent.map((game) => (
        <div key={game.id} className="col-12 col-md-6 col-lg-4">
          <GameCard game={game} />
>>>>>>> Stashed changes
        </div>
      ))}
    </div>
  </div>
);
}
export default GameCatalog;
