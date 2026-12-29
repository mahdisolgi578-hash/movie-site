const genres = [
  { id: 1, name: "Action" },
  { id: 2, name: "Adventure" },
  { id: 3, name: "Animation" },
];
const movies = [
  {
    id: 101,
    title: "The Wolf of Wall Street",
    poster_path: "The Wolf.jpg",
    vote_average: 8.5,
    genre_ids: [1, 2],
  },
  {
    id: 102,
    title: "Interstellar",
    poster_path: "Interstellar.jpg",
    vote_average: 8.2,
    genre_ids: [3],
  },
];
//API
const API_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzZWRhMGFlZDA1YTcxM2IxZGY3NTIyZDIxMjAzNDdhMiIsIm5iZiI6MTc5ODQ0Mzg1NC45MzgsInN1YiI6IjZiMzIxMzRlMjFmM2ZkY2RhNDdlZTU5OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.GvtgTotp_EUTxJTP-Zf9u9STajGkWyKc0HMgPVFOmDc";

const API_URL =
  "https://noisy-wind-49e2.mahdisolgi578.workers.dev/3/movie/popular";
// Elements
const movieGrid = document.querySelector("#movie-grid");

function getMovieCardData(movie, genres) {
  const selectedGenres = movie.genre_ids.map((genreId) => {
    const foundGenre = genres.find((genre) => {
      return genre.id === genreId;
    });

    return foundGenre?.name ?? "Unknown";
  });
  const data = {
    title: movie.title,
    poster: movie.poster_path,
    rating: movie.vote_average,
    genres: selectedGenres,
  };
  return data;
}

function createMovieCard(movieData) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  const poster = document.createElement("img");
  const posterUrl = "https://wsrv.nl/?url=image.tmdb.org/t/p/w185" + movieData.poster + "&output=webp&q=60";
  let tries = 0;

  poster.addEventListener("error", () => {
    if (tries >= 5) {
      console.log("Poster failed:", movieData.title);
      return;
    }
    tries++;
    setTimeout(() => {
        poster.src = posterUrl + "&retry=" + tries;
    }, 1000 * tries);
  });

  poster.src = posterUrl;

  const title = document.createElement("h3");
  title.textContent = movieData.title;

  const genre = document.createElement("p");
  genre.textContent = movieData.genres.join("/");

  const rating = document.createElement("span");
  rating.textContent = movieData.rating.toFixed(1);

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "View Info";

  const cardFooter = document.createElement("div");
  cardFooter.classList.add("card-footer");
  cardFooter.append(rating, button);

  card.append(poster, title, genre, cardFooter); 

  return card;
}

async function getPopularMovies() {
  const headers = {
    Authorization: `Bearer ${API_TOKEN}`,
  };

  const response = await fetch(
    `https://noisy-wind-49e2.mahdisolgi578.workers.dev/3/movie/popular`,
    {
      headers,
    }
  );

  const data = await response.json();

  return data.results;
}

async function getMovieGenres() {
  const headers = {
    Authorization: `Bearer ${API_TOKEN}`,
  };

  const response = await fetch(
    `https://noisy-wind-49e2.mahdisolgi578.workers.dev/3/genre/movie/list`,
    {
      headers,
    }
  );

  const data = await response.json();
  return data.genres;
}

async function init() {
  const movieGenres = await getMovieGenres();

  const popularMovies = await getPopularMovies();

  const popularData = popularMovies.map((movie) => {
    return getMovieCardData(movie, movieGenres);
    
  });

  movieGrid.textContent = "";

  for (const data of popularData) {

    const movieCard = createMovieCard(data);
    movieGrid.appendChild(movieCard);
  }
  return popularData;
}

init();
