import Link from "next/link";
import { useQueries } from "@tanstack/react-query";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { useFavoritesQuery } from "../../hooks/use-favorites";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

export function FavoriteMovieList() {
  const favoritesQuery = useFavoritesQuery();
  const favorites = favoritesQuery.data ?? [];

  // 서버는 movieId만 알고 있어서 제목과 포스터는 TMDB에서 영화별로 가져와요.
  const movieQueries = useQueries({
    queries: favorites.map((favorite) => ({
      queryKey: ["movies", "detail", favorite.movieId],
      queryFn: () => getMovieDetail(favorite.movieId),
      staleTime: 30 * 1000,
    })),
  });

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold text-(--text-h)">
        내 즐겨찾기
        {favoritesQuery.data && ` (${favorites.length})`}
      </h2>
      {favoritesQuery.isLoading ? (
        <p>불러오는 중이에요.</p>
      ) : favoritesQuery.isError ? (
        <p>즐겨찾기를 불러오지 못했어요.</p>
      ) : favorites.length === 0 ? (
        <p>즐겨찾기한 영화가 없어요.</p>
      ) : (
        <ul className="grid list-none grid-cols-2 gap-4 p-0">
          {favorites.map((favorite, index) => {
            const movie = movieQueries[index]?.data;
            const posterUrl = movie ? getTmdbPosterUrl(movie.poster_path) : null;

            return (
              <li key={favorite.favoriteId}>
                <Link
                  href={`/movies/${favorite.movieId}`}
                  className="flex flex-col gap-2 no-underline"
                >
                  {posterUrl ? (
                    <img
                      src={posterUrl}
                      alt={`${movie?.title} 포스터`}
                      className="aspect-[2/3] w-full rounded-md object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[2/3] w-full items-center justify-center rounded-md bg-(--code-bg) text-sm">
                      {movie ? "이미지 없음" : "불러오는 중"}
                    </div>
                  )}
                  <span className="text-sm font-semibold text-(--text-h)">
                    {movie?.title ?? `영화 ${favorite.movieId}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
