
import { useState } from 'react';
import './App.css';

import Characters from './pages/Characters';
import Episodes from './pages/Episodes';
import CharacterDetails from './pages/CharacterDetails';

function App() {
  const [activePage, setActivePage] = useState('characters');
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  function openCharacters() {
    setSelectedCharacter(null);
    setActivePage('characters');
  }

  return (
    <div className="app">

      <header className="header">
        <h1>Rick and Morty Dashboard</h1>
        <p>Explore o universo de Rick and Morty</p>
      </header>

      <nav className="navigation">
        <button
          className={activePage === 'characters' ? 'active' : ''}
          onClick={openCharacters}
        >
          Personagens
        </button>

        <button
          className={activePage === 'episodes' ? 'active' : ''}
          onClick={() => {
            setSelectedCharacter(null);
            setActivePage('episodes');
          }}
        >
          Episódios
        </button>
      </nav>

      <main className="main-content">

        {activePage === 'characters' && (
          selectedCharacter ? (
            <CharacterDetails
              character={selectedCharacter}
              onBack={() => setSelectedCharacter(null)}
            />
          ) : (
            <Characters
              onSelectCharacter={setSelectedCharacter}
            />
          )
        )}

        {activePage === 'episodes' && <Episodes />}

      </main>

    </div>
  );
}

export default App;
