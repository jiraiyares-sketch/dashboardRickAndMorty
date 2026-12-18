
import { useEffect, useState } from 'react';
import { searchCharacters } from '../services/api';
import rickPrimeImage from '../assets/rick-prime.png';
import loadingGif from '../assets/rick-loading.gif';

function Characters({ onSelectCharacter }) {

  const customImages = {
    285: rickPrimeImage,
  };

  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [species, setSpecies] = useState('');

  const [filters, setFilters] = useState({
    name: '',
    status: '',
    species: '',
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('rickMortyFavorites');
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      'rickMortyFavorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  async function loadCharacters() {
    setLoading(true);
    setError('');

    try {
      const data = await searchCharacters({
        ...filters,
        page: String(page),
      });

      setCharacters(data.results || []);
      setNextPage(data.info.next);
      setPrevPage(data.info.prev);

    } catch (err) {
      setError('Não foi possível carregar os personagens.');
      setCharacters([]);
      setNextPage(null);
      setPrevPage(null);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCharacters();
  }, [page, filters]);

  function handleSearch(event) {
    event.preventDefault();

    setPage(1);

    setFilters({
      name: name.trim(),
      status,
      species: species.trim(),
    });

    setShowFavorites(false);
  }

  function clearFilters() {
    setName('');
    setStatus('');
    setSpecies('');

    setPage(1);

    setFilters({
      name: '',
      status: '',
      species: '',
    });

    setShowFavorites(false);
  }

  function toggleFavorite(character) {
    setFavorites((current) => {
      const exists = current.some(
        (item) => item.id === character.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== character.id
        );
      }

      return [...current, character];
    });
  }

  function isFavorite(id) {
    return favorites.some(
      (item) => item.id === id
    );
  }

  function translateStatus(value) {
    const translations = {
      Alive: 'Vivo',
      Dead: 'Morto',
      unknown: 'Desconhecido',
    };

    return translations[value] || value;
  }

  function translateGender(value) {
    const translations = {
      Male: 'Masculino',
      Female: 'Feminino',
      Genderless: 'Sem gênero',
      unknown: 'Desconhecido',
    };

    return translations[value] || value;
  }

  function translateSpecies(value) {
    const translations = {
      Human: 'Humano',
      Alien: 'Alienígena',
      Humanoid: 'Humanoide',
      Animal: 'Animal',
      Robot: 'Robô',
      Mythological: 'Mitológico',
      Disease: 'Doença',
      Cronenberg: 'Cronenberg',
      Poopybutthole: 'Poopybutthole',
      unknown: 'Desconhecida',
    };

    return translations[value] || value;
  }

  const displayedCharacters = showFavorites
    ? favorites
    : characters;

  return (
    <section className="characters-page">

      <h2>Personagens</h2>

      <div className="favorite-filter">

        <button
          className={!showFavorites ? 'selected' : ''}
          onClick={() => setShowFavorites(false)}
        >
          Todos os personagens
        </button>

        <button
          className={showFavorites ? 'selected' : ''}
          onClick={() => setShowFavorites(true)}
        >
          ❤️ Favoritos ({favorites.length})
        </button>

      </div>

      <form
        className="search-panel"
        onSubmit={handleSearch}
      >

        <div className="search-field">

          <label htmlFor="character-name">
            Nome do personagem
          </label>

          <input
            id="character-name"
            type="text"
            placeholder="Ex: Rick Sanchez"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

        </div>

        <div className="filter-fields">

          <div className="search-field">

            <label htmlFor="character-status">
              Status
            </label>

            <select
              id="character-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Todos</option>
              <option value="alive">Vivo</option>
              <option value="dead">Morto</option>
              <option value="unknown">Desconhecido</option>
            </select>

          </div>

          <div className="search-field">

            <label htmlFor="character-species">
              Espécie
            </label>

            <input
              id="character-species"
              type="text"
              placeholder="Ex: Human"
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
            />

          </div>

        </div>

        <div className="search-buttons">

          <button type="submit">
            Pesquisar
          </button>

          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
          >
            Limpar filtros
          </button>

        </div>

      </form>

      {!showFavorites && loading && (
  <div className="loading-container">
    <img
      src={loadingGif}
      alt="Rick sendo carregado"
      className="loading-gif"
    />

    <p>Buscando personagens no multiverso...</p>
  </div>
)}

      {!showFavorites && error && (
        <div className="error-message">

          <p>{error}</p>

          <button onClick={loadCharacters}>
            Tentar novamente
          </button>

        </div>
      )}

      {!loading && !error && displayedCharacters.length === 0 && (
        <p className="feedback-message">
          {showFavorites
            ? 'Você ainda não possui personagens favoritos.'
            : 'Nenhum personagem encontrado.'}
        </p>
      )}

      {(showFavorites || (!loading && !error)) &&
        displayedCharacters.length > 0 && (

          <div className="characters-grid">

            {displayedCharacters.map((character) => (

              <article
                className="character-card"
                key={character.id}
                onClick={() => onSelectCharacter(character)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCharacter(character);
                  }
                }}
              >

                <button
                  type="button"
                  className="favorite-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(character);
                  }}
                  aria-label={
                    isFavorite(character.id)
                      ? 'Remover dos favoritos'
                      : 'Adicionar aos favoritos'
                  }
                >
                  {isFavorite(character.id) ? '❤️' : '🤍'}
                </button>

                <img
                  src={customImages[character.id] || character.image}
                  alt={character.name}
                />

                <div className="character-info">

                  <h3>{character.name}</h3>

                  <p>
                    Status: {translateStatus(character.status)}
                  </p>

                  <p>
                    Espécie: {translateSpecies(character.species)}
                  </p>

                  <p>
                    Gênero: {translateGender(character.gender)}
                  </p>

                  <p>
                    Origem: {character.origin.name}
                  </p>

                  <p>
                    Localização atual: {character.location.name}
                  </p>

                </div>

              </article>

            ))}

          </div>
        )}

      {!showFavorites && !loading && !error &&
        characters.length > 0 && (

          <div className="pagination">

            <button
              disabled={!prevPage}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </button>

            <span>Página {page}</span>

            <button
              disabled={!nextPage}
              onClick={() => setPage(page + 1)}
            >
              Próxima
            </button>

          </div>
        )}

    </section>
  );
}

export default Characters;
