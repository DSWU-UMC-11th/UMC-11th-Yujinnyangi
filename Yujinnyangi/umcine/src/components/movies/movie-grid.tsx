import type { TmdbMovieListItem } from "../../api/movies/models";
import MovieCard from "./movie-card";

type MovieGridProps = {
  movies: TmdbMovieListItem[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-6 p-0 min-[421px]:grid-cols-2 min-[641px]:grid-cols-3 min-[1025px]:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </ul>
  );
}
