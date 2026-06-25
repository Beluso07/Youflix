import { Clock, Film, Play, Search, Sparkles, Star, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'

type Movie = {
  id: number
  title: string
  year: number
  rating: number
  duration: string
  genre: string
  mood: string
  description: string
  poster: string
  backdrop: string
  trailer: string
}

const movies: Movie[] = [
  {
    id: 1,
    title: 'Duna: Parte Dois',
    year: 2024,
    rating: 8.5,
    duration: '2h 46m',
    genre: 'Ficcao cientifica',
    mood: 'Epico',
    description:
      'Paul Atreides se une aos Fremen em uma jornada de vinganca, poder e destino nas areias de Arrakis.',
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    trailer: 'https://www.youtube.com/embed/Way9Dexny3w',
  },
  {
    id: 2,
    title: 'Interestelar',
    year: 2014,
    rating: 8.7,
    duration: '2h 49m',
    genre: 'Aventura',
    mood: 'Emocionante',
    description:
      'Um grupo de exploradores atravessa um buraco de minhoca para procurar um novo lar para a humanidade.',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
  },
  {
    id: 3,
    title: 'Homem-Aranha: Atraves do Aranhaverso',
    year: 2023,
    rating: 8.4,
    duration: '2h 20m',
    genre: 'Animacao',
    mood: 'Eletrizante',
    description:
      'Miles Morales encara novas versoes do Homem-Aranha em uma aventura visualmente explosiva pelo multiverso.',
    poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    trailer: 'https://www.youtube.com/embed/shW9i6k8cB0',
  },
  {
    id: 4,
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.1,
    duration: '3h 00m',
    genre: 'Drama',
    mood: 'Intenso',
    description:
      'A trajetoria do fisico J. Robert Oppenheimer e o peso historico da criacao da bomba atomica.',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    trailer: 'https://www.youtube.com/embed/uYPbbksJxIg',
  },
  {
    id: 5,
    title: 'Batman: O Cavaleiro das Trevas',
    year: 2008,
    rating: 8.5,
    duration: '2h 32m',
    genre: 'Acao',
    mood: 'Sombrio',
    description:
      'Batman enfrenta o Coringa em uma escalada de caos que coloca Gotham e seus valores no limite.',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',
    trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
  },
  {
    id: 6,
    title: 'Divertida Mente 2',
    year: 2024,
    rating: 7.6,
    duration: '1h 36m',
    genre: 'Familia',
    mood: 'Leve',
    description:
      'Riley cresce e novas emocoes chegam a sala de controle, mudando tudo de um jeito inesperado.',
    poster: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/p5ozvmdgsmbWe0H8Xk7Rc8SCwAB.jpg',
    trailer: 'https://www.youtube.com/embed/LEjhY15eCx0',
  },
]

const genres = ['Todos', ...Array.from(new Set(movies.map((movie) => movie.genre)))]

export function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie>(movies[0])
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [query, setQuery] = useState('')

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return movies.filter((movie) => {
      const matchesGenre = selectedGenre === 'Todos' || movie.genre === selectedGenre
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [movie.title, movie.genre, movie.mood, String(movie.year)]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)

      return matchesGenre && matchesQuery
    })
  }, [query, selectedGenre])

  return (
    <main className="app-shell">
      <section className="hero" style={{ backgroundImage: `url(${selectedMovie.backdrop})` }}>
        <div className="hero-overlay" />
        <nav className="topbar" aria-label="Navegacao principal">
          <a className="brand" href="#inicio" aria-label="Youflix inicio">
            <span className="brand-mark">
              <Play size={18} fill="currentColor" />
            </span>
            Youflix
          </a>
          <div className="nav-actions">
            <a href="#catalogo">Catalogo</a>
            <a href="#trailer">Trailer</a>
          </div>
        </nav>

        <div className="hero-content" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={16} />
              Destaque da semana
            </p>
            <h1>{selectedMovie.title}</h1>
            <p className="hero-description">{selectedMovie.description}</p>
            <div className="movie-facts" aria-label="Informacoes do filme em destaque">
              <span>
                <Star size={17} fill="currentColor" />
                {selectedMovie.rating.toFixed(1)}
              </span>
              <span>
                <Clock size={17} />
                {selectedMovie.duration}
              </span>
              <span>
                <Film size={17} />
                {selectedMovie.genre}
              </span>
            </div>
            <div className="hero-actions">
              <a className="primary-button" href="#trailer">
                <Play size={18} fill="currentColor" />
                Assistir trailer
              </a>
              <a className="secondary-button" href="#catalogo">
                Explorar catalogo
              </a>
            </div>
          </div>

          <button
            className="feature-poster"
            type="button"
            onClick={() => document.getElementById('trailer')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label={`Abrir trailer de ${selectedMovie.title}`}
          >
            <img src={selectedMovie.poster} alt={`Poster de ${selectedMovie.title}`} />
            <span>
              <Play size={18} fill="currentColor" />
              Trailer oficial
            </span>
          </button>
        </div>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="section-heading">
          <p className="eyebrow dark">
            <TrendingUp size={16} />
            Filmes selecionados
          </p>
          <h2>Escolha o clima da sessao</h2>
        </div>

        <div className="toolbar">
          <label className="search-box" htmlFor="movie-search">
            <Search size={18} />
            <input
              id="movie-search"
              type="search"
              placeholder="Buscar por filme, genero ou ano"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="genre-tabs" aria-label="Filtrar por genero">
            {genres.map((genre) => (
              <button
                className={genre === selectedGenre ? 'active' : ''}
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <button
              className={movie.id === selectedMovie.id ? 'movie-card selected' : 'movie-card'}
              key={movie.id}
              type="button"
              onClick={() => setSelectedMovie(movie)}
            >
              <img src={movie.poster} alt={`Poster de ${movie.title}`} loading="lazy" />
              <span className="card-rating">
                <Star size={14} fill="currentColor" />
                {movie.rating.toFixed(1)}
              </span>
              <span className="card-body">
                <strong>{movie.title}</strong>
                <small>
                  {movie.year} - {movie.genre} - {movie.duration}
                </small>
              </span>
            </button>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <p className="empty-state">Nenhum filme encontrado com os filtros atuais.</p>
        )}
      </section>

      <section className="trailer-section" id="trailer">
        <div className="trailer-copy">
          <p className="eyebrow dark">
            <Play size={16} fill="currentColor" />
            Trailer oficial
          </p>
          <h2>{selectedMovie.title}</h2>
          <p>{selectedMovie.description}</p>
        </div>
        <div className="video-frame">
          <iframe
            title={`Trailer oficial de ${selectedMovie.title}`}
            src={selectedMovie.trailer}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  )
}
