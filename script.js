const API_KEY = 'b33d575da308cce45f11e930cf8841e1';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

const movieList = document.getElementById('movie-list');
const heroSection = document.getElementById('hero');
const heroTitle = document.getElementById('hero-title');
const heroOverview = document.getElementById('hero-overview');

async function fetchNowPlayingMovies() {
  const url = `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API 요청 실패: ${response.status}`);
  }

  const data = await response.json();
  return data.results;
}

function getPosterUrl(posterPath, size = 'w500') {
  if (!posterPath) {
    return 'https://via.placeholder.com/500x750/333/999?text=No+Image';
  }
  return `${IMAGE_BASE}/${size}${posterPath}`;
}

function getBackdropUrl(backdropPath) {
  if (!backdropPath) return null;
  return `${IMAGE_BASE}/original${backdropPath}`;
}

function setHeroMovie(movie) {
  heroTitle.textContent = movie.title;
  heroOverview.textContent = movie.overview || '줄거리 정보가 없습니다.';

  const backdrop = getBackdropUrl(movie.backdrop_path);
  if (backdrop) {
    heroSection.style.backgroundImage = `url(${backdrop})`;
  }
}

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.title = movie.title;

  const poster = document.createElement('img');
  poster.className = 'movie-card__poster';
  poster.src = getPosterUrl(movie.poster_path);
  poster.alt = movie.title;
  poster.loading = 'lazy';

  const title = document.createElement('p');
  title.className = 'movie-card__title';
  title.textContent = movie.title;

  const rating = document.createElement('p');
  rating.className = 'movie-card__rating';
  rating.textContent = `★ ${movie.vote_average.toFixed(1)}`;

  card.appendChild(poster);
  card.appendChild(title);
  card.appendChild(rating);

  card.addEventListener('click', () => setHeroMovie(movie));

  return card;
}

function renderMovies(movies) {
  movieList.innerHTML = '';

  movies.forEach((movie) => {
    movieList.appendChild(createMovieCard(movie));
  });

  if (movies.length > 0) {
    setHeroMovie(movies[0]);
  }
}

function showError(message) {
  movieList.innerHTML = `<p class="error">${message}</p>`;
  heroTitle.textContent = '영화를 불러올 수 없습니다';
  heroOverview.textContent = '';
}

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

async function init() {
  try {
    const movies = await fetchNowPlayingMovies();
    renderMovies(movies);
  } catch (error) {
    console.error(error);
    showError('영화 데이터를 불러오는 데 실패했습니다. API 키와 네트워크 연결을 확인해 주세요.');
  }
}

init();
