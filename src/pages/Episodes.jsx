import { useEffect, useState } from 'react';
import { getEpisodes } from '../services/api';

function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [name, setName] = useState('');
  const [episodeCode, setEpisodeCode] = useState('');

  async function loadEpisodes(currentPage = page, search = {}) {
    setLoading(true);
    setError('');

    try {
      const data = await getEpisodes(currentPage, search);

      setEpisodes(data.results);
      setNextPage(data.info.next);
      setPrevPage(data.info.prev);
    } catch (err) {
      setEpisodes([]);
      setNextPage(null);
      setPrevPage(null);
      setError('Não foi possível carregar os episódios.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEpisodes(1);
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    setPage(1);
    loadEpisodes(1, {
      name: name.trim(),
      episode: episodeCode.trim(),
    });
  }

  function clearFilters() {
    setName('');
    setEpisodeCode('');
    setPage(1);
    loadEpisodes(1);
  }

  function handlePageChange(next) {
    const newPage = page + next;
    setPage(newPage);

    loadEpisodes(newPage, {
      name: name.trim(),
      episode: episodeCode.trim(),
    });
  }

  return (
    <section className="episodes-page">
      <h2>Episódios</h2>

      <form className="search-panel" onSubmit={handleSearch}>
        <div className="filter-fields">
          <div className="search-field">
            <label htmlFor="episode-name">
              Nome do episódio
            </label>

            <input
              id="episode-name"
              type="text"
              placeholder="Ex: Pilot"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label htmlFor="episode-code">
              Código do episódio
            </label>

            <input
              id="episode-code"
              type="text"
              placeholder="Ex: S01E01"
              value={episodeCode}
              onChange={(e) => setEpisodeCode(e.target.value)}
            />
          </div>
        </div>

        <div className="search-buttons">
          <button type="submit">Pesquisar</button>

          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
          >
            Limpar filtros
          </button>
        </div>
      </form>

      {loading && (
        <p className="feedback-message">
          Carregando episódios...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
          <button onClick={() => loadEpisodes(1)}>
            Tentar novamente
          </button>
        </p>
      )}

      {!loading && !error && episodes.length === 0 && (
        <p className="feedback-message">
          Nenhum episódio encontrado.
        </p>
      )}

      {!loading && !error && episodes.length > 0 && (
        <div className="episodes-grid">
          {episodes.map((episode) => {
            const season = episode.episode.substring(0, 3);
            const number = episode.episode.substring(4);

            return (
              <article className="episode-card" key={episode.id}>
                <div className="episode-number">
                  {episode.episode}
                </div>

                <div className="episode-info">
                  <h3>{episode.name}</h3>

                  <p>Temporada: {season}</p>
                  <p>Número: {number}</p>

                  <p>
                    Exibição: {episode.air_date}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!loading && !error && episodes.length > 0 && (
        <div className="pagination">
          <button
            disabled={!prevPage}
            onClick={() => handlePageChange(-1)}
          >
            Anterior
          </button>

          <span>Página {page}</span>

          <button
            disabled={!nextPage}
            onClick={() => handlePageChange(1)}
          >
            Próxima
          </button>
        </div>
      )}
    </section>
  );
}

export default Episodes;