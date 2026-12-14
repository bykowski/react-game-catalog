import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from 'react';


function GameCatalog({ games }) {
  const[filteredContent, setFilteredContent] = useState(games)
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
      <div className="row game-list">
          {
            filteredContent.map( game =>
              <div className="col-12 col-md-6 col-lg-4">
                <GameCard game={game} />
              </div>
            )
          }
      </div>
    </div>
  );
}

export default GameCatalog;
