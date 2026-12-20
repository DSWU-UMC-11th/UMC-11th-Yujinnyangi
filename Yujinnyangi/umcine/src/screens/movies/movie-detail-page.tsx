"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { FavoriteButton } from "../../components/movies/favorite-button";
import { MovieRatingSection } from "../../components/movies/movie-rating-section";
import { getMovieDetailErrorMessage } from "../../utils/movies/get-movie-detail-error-message";
import {
  getTmdbBackdropUrl,
  getTmdbPosterUrl,
} from "../../utils/movies/tmdb-image";

function formatRuntime(runtime: number | null) {
  if (runtime === null) return "상영 시간 정보가 없어요.";

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  if (hours === 0) return `${minutes}분`;
  return minutes === 0 ? `${hours}시간` : `${hours}시간 ${minutes}분`;
}

// URL의 movieId는 서버 컴포넌트인 page.tsx가 읽어서 props로 넘겨 줘요.
export function MovieDetailPage({ movieId: movieIdParam }: { movieId: string }) {
  const movieId = Number(movieIdParam);
  const isValidMovieId = Number.isInteger(movieId) && movieId > 0;

  const movieDetailQuery = useQuery({
    queryKey: ["movies", "detail", movieId],
    queryFn: () => getMovieDetail(movieId),
    enabled: isValidMovieId,
    staleTime: 30 * 1000,
  });

  if (!isValidMovieId) {
    return (
      <main className="mx-auto w-full max-w-[1440px] p-10">
        올바르지 않은 영화 번호예요.
      </main>
    );
  }

  if (movieDetailQuery.isPending) {
    return (
      <main className="mx-auto w-full max-w-[1440px] p-10">
        영화 정보를 불러오는 중이에요.
      </main>
    );
  }

  if (movieDetailQuery.isError) {
    return (
      <main className="mx-auto w-full max-w-[1440px] p-10">
        {getMovieDetailErrorMessage(movieDetailQuery.error)}
      </main>
    );
  }

  const movie = movieDetailQuery.data;
  const posterUrl = getTmdbPosterUrl(movie.poster_path);
  const backdropUrl = getTmdbBackdropUrl(movie.backdrop_path);
  const genres = movie.genres.map((genre) => genre.name).join(", ");

  return (
    <main className="relative overflow-hidden text-left">
      {backdropUrl ? (
        <img
          src={backdropUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-(--code-bg) text-sm text-(--text)">
          이미지 없음
        </div>
      )}
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8 p-10 text-white md:flex-row">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={`${movie.title} 포스터`}
            className="aspect-[2/3] w-64 shrink-0 self-start rounded-lg object-cover shadow-lg"
          />
        ) : (
          <div className="flex aspect-[2/3] w-64 shrink-0 items-center justify-center self-start rounded-lg bg-(--code-bg) text-sm text-(--text) shadow-lg">
            이미지 없음
          </div>
        )}
        <div className="flex flex-col gap-3">
          <Link href="/" className="text-sm text-white/70">
            ← 영화 목록
          </Link>
          <h1 className="text-4xl font-bold text-white">{movie.title}</h1>
          <p className="text-white/70">{movie.original_title}</p>
          <p className="text-sm text-white/70">
            {movie.release_date} · {genres} · {formatRuntime(movie.runtime)}
          </p>
          <h2 className="mt-4 text-xl text-white">{movie.tagline}</h2>
          <p className="max-w-2xl leading-relaxed text-white/90">
            {movie.overview}
          </p>
          <FavoriteButton movieId={movieId} />
          <MovieRatingSection movieId={movieId} />
        </div>
      </div>
    </main>
  );
}
