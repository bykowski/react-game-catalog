import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from 'react';


function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  const[filteredContent, setFilteredContent] = useState(games)
  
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
        <div className="col-12 col-md-6 col-lg-4">
          <GameCard game={games[0]} />
        </div>
          {
            filteredContent.map( game =>
              <div className="col-12 col-md-6 col-lg-4">
                <GameCard game={game} />
              </div>
            )
          }
      </div>
    </div>
  </div>
);
}
export default GameCatalog;
