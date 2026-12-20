import Link from "next/link";
import type { TmdbMovieListItem } from "../../api/movies/models";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import { BookmarkButton } from "../bookmark-button";

type MovieCardProps = {
  movie: TmdbMovieListItem;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getTmdbPosterUrl(movie.poster_path);

  return (
    <li className="list-none text-left">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-(--code-bg)">
        <Link
          href={`/movies/${movie.id}`}
          aria-label={`${movie.title} 상세 보기`}
        >
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.title}
              className="block h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-(--code-bg) text-sm text-(--text)">
              이미지 없음
            </div>
          )}
        </Link>
        <BookmarkButton movieId={movie.id} />
      </div>
      <p className="mt-3 truncate text-sm font-semibold text-(--text-h)">
        <Link href={`/movies/${movie.id}`}>
          {movie.title}
        </Link>
      </p>
      <p className="mt-1 text-xs text-(--text)">{movie.release_date}</p>
    </li>
  );
}
