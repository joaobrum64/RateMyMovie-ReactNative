import { Filme } from '../types/Filme';


const API_URL = 'https://api.themoviedb.org/3';
const API_KEY = 'f32dd6288cf35b8e0d4445e1fe3d8064';


export const fetchFilmesPopulares = async (page = 1): Promise<Filme[]> => {
  
  const response = await fetch(`${API_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${page}`);
  
  if (!response.ok) throw new Error('Erro ao buscar filmes populares');

  const dados = await response.json();

  return dados.results.map((f: any) => ({
    id: f.id,
    titulo: f.title,
    imagem: typeof f.poster_path === 'string'
      ? `https://image.tmdb.org/t/p/w500${f.poster_path}`
      : undefined,
    nota: f.vote_average,
    sinopse: f.overview,
  }));

};


export const searchFilmes = async (
 
  query: string,
  page = 1
): Promise<{ results: Filme[]; total: number }> => {
  if (!query) return { results: [], total: 0 };

  const response = await fetch(
    `${API_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}&page=${page}`
  );

  if (!response.ok) throw new Error('Erro ao buscar filmes');

  const dados = await response.json();

  const filmes: Filme[] = dados.results.map((f: any) => ({
    id: f.id,
    titulo: f.title,
    imagem: typeof f.poster_path === 'string'
      ? `https://image.tmdb.org/t/p/w500${f.poster_path}`
      : undefined,
    nota: f.vote_average,
    sinopse: f.overview,
  }));

  return { results: filmes, total: dados.total_results };
  
};


export const searchFilmeById = async (id: number): Promise<Filme> => {
 
  const response = await fetch(`${API_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`);
 
  if (!response.ok) throw new Error('Filme não encontrado');

  const dados = await response.json();

  return {
    id: dados.id,
    titulo: dados.title,
    imagem: typeof dados.poster_path === 'string'
      ? `https://image.tmdb.org/t/p/w500${dados.poster_path}`
      : undefined,
    nota: dados.vote_average,
    sinopse: dados.overview,
  };
  
};
