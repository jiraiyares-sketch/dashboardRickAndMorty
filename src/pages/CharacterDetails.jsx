
import { useEffect, useState } from 'react';
import rickPrimeImage from '../assets/rick-prime.png';

function CharacterDetails({ character, onBack }) {
  const [episodes, setEpisodes] = useState([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState(true);

  useEffect(() => {
    async function loadEpisodes() {
      setLoadingEpisodes(true);

      try {
        const data = await Promise.all(
          character.episode.map(async (url) => {
            const response = await fetch(url);

            if (!response.ok) {
              throw new Error('Erro ao buscar episódio');
            }

            return response.json();
          })
        );

        setEpisodes(data);
      } catch (error) {
        setEpisodes([]);
      } finally {
        setLoadingEpisodes(false);
      }
    }

    loadEpisodes();
  }, [character]);

  const status = {
    Alive: 'Vivo',
    Dead: 'Morto',
    unknown: 'Desconhecido',
  };

  const gender = {
    Male: 'Masculino',
    Female: 'Feminino',
    Genderless: 'Sem gênero',
    unknown: 'Desconhecido',
  };

  const species = {
    Human: 'Humano',
    Alien: 'Alienígena',
    Humanoid: 'Humanoide',
    Animal: 'Animal',
    Robot: 'Robô',
    Poopybutthole: 'Poopybutthole',
    Mythological: 'Mitológico',
    Disease: 'Doença',
    Cronenberg: 'Cronenberg',
    unknown: 'Desconhecida',
  };

  const characterImage =
    character.id === 285
      ? rickPrimeImage
      : character.image;

  return (
    <section className="character-details">

      <button
        className="back-button"
        onClick={onBack}
      >
        ← Voltar para personagens
      </button>

      <div className="details-container">

        <img
          className="details-image"
          src={characterImage}
          alt={character.name}
        />

        <div className="details-info">

          <h2>{character.name}</h2>

          <p>
            <strong>Status:</strong>{' '}
            {status[character.status] || character.status}
          </p>

          <p>
            <strong>Espécie:</strong>{' '}
            {species[character.species] || character.species}
          </p>

          <p>
            <strong>Gênero:</strong>{' '}
            {gender[character.gender] || character.gender}
          </p>

          <p>
            <strong>Tipo:</strong>{' '}
            {character.type || 'Não informado'}
          </p>

          <p>
            <strong>Origem:</strong>{' '}
            {character.id === 285
            ? 'Dimensão Prime (Dimensão Cronenberg)'
          : character.origin.name}
            
          </p>

          <p>
            <strong>Localização atual:</strong>{' '}
            
            {character.id === 285
            ? 'Base do Rick Prime (lugar desconhecido) estava no caso que ele tá tipo morto pra ca*****'
            : character.id === 118
            ? 'Prisão temporal'
          : character.location.name}
          </p>

        </div>

      </div>

      <div className="character-episodes">

        <h3>Episódios em que aparece</h3>
        {character.id === 118 && (
  <>
    <article className="episode-item">
      <h4>Unmortricken</h4>
      <p>Temporada: 7ª temporada</p>
      <p>Episódio: S07E05</p>
    </article>

    <article className="episode-item">
      <h4>There's Something About Morty</h4>
      <p>Temporada: 9ª temporada</p>
      <p>Episódio: S09E01</p>
    </article>
  </>
)}
        {character.id === 285 && (
  <article className="episode-item">
    <h4>Unmortricken</h4>
    <p>Temporada: 7ª temporada</p>
    <p>Episódio: S07E05</p>
    <p>Aparição: Rick Prime</p>
  </article>
)}

        {loadingEpisodes && (
          <p>Carregando episódios...</p>
        )}

        {!loadingEpisodes && episodes.length === 0 && (
          <p>Não foi possível carregar os episódios.</p>
        )}

        <div className="episode-list">

          {episodes.map((episode) => (

            <article
              key={episode.id}
              className="episode-item"
            >

              <h4>{episode.name}</h4>

              <p>
                Código: {episode.episode}
              </p>

              <p>
                Data de exibição: {episode.air_date}
              </p>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default CharacterDetails;
