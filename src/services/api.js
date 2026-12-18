
const API_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters(page = 1) {
  const response = await fetch(
    `${API_URL}/character?page=${page}`
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar personagens');
  }

  return await response.json();
}


export async function getEpisodes(page = 1, filters = {}) {
  const params = new URLSearchParams({
    page: String(page),
  });

  Object.entries(filters).forEach(([key, value]) => {
    if (value.trim() !== '') {
      params.append(key, value);
    }
  });

  const response = await fetch(
    `${API_URL}/episode?${params.toString()}`
  );

  if (!response.ok) {
    if (response.status === 404) {
      return {
        results: [],
        info: { next: null, prev: null },
      };
    }

    throw new Error('Erro ao buscar episódios');
  }

  return await response.json();
}


export async function searchCharacters(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value.trim() !== '') {
      params.append(key, value);
    }
  });

  const response = await fetch(
    `${API_URL}/character?${params.toString()}`
  );

  if (!response.ok) {
    if (response.status === 404) {
      return { results: [], info: { next: null, prev: null } };
    }

    throw new Error('Erro ao pesquisar personagens');
  }

  return await response.json();
}
