import { MovieCard } from '../MovieCard/MovieCard';
import './MovieList.scss';

export const MovieList = ({ movies }) => (
  <div className="movies">
    {movies.map(filmeDaVez => (
      <MovieCard movie={filmeDaVez} key={filmeDaVez.imdbId} />
    ))}
  </div>
);
