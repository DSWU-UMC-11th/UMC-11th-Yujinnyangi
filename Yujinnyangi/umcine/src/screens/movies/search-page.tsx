"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, type SubmitEvent } from "react";
import { searchMovies } from "../../api/movies/search-movies";
import { BookmarkButton } from "../../components/bookmark-button";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

// 검색어는 서버 컴포넌트인 page.tsx가 searchParams에서 읽어서 props로 넘겨 줘요.
export function SearchPage({ query = "" }: { query?: string }) {
  const router = useRouter();
  const [searchText, setSearchText] = useState(query);
  const normalizedQuery = query.trim();

  useEffect(() => {
    setSearchText(query);
  }, [query]);

  const searchQuery = useQuery({
    queryKey: ["movies", "search", { query: normalizedQuery }],
    queryFn: () => searchMovies({ query: normalizedQuery }),
    enabled: normalizedQuery.length > 0,
  });

  const movies = searchQuery.data?.results ?? [];

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = searchText.trim();
    router.push(
      nextQuery ? `/search?query=${encodeURIComponent(nextQuery)}` : "/search",
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] p-10 text-left">
      <h1 className="mb-6 text-2xl font-bold text-(--text-h)">영화 검색</h1>
      <form onSubmit={handleSubmit} className="mb-8 flex gap-2">
        <input
          aria-label="검색어"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="영화 제목을 입력하세요"
          className="h-10 flex-1 rounded-md border border-(--border) bg-(--bg) px-3 text-sm text-(--text-h) outline-none focus:border-(--text-h)"
        />
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-md border-none bg-[#2f6feb] px-5 text-sm font-semibold text-white"
        >
          검색
        </button>
      </form>

      {!normalizedQuery ? (
        <p className="text-(--text)">검색어를 입력해 주세요.</p>
      ) : (
        <>
          <h2 className="text-xl">‘{query}’ 검색 결과</h2>
          {searchQuery.isLoading ? (
            <p className="mt-4 text-(--text)">검색 결과를 불러오는 중이에요.</p>
          ) : searchQuery.isError ? (
            <p className="mt-4 text-(--text)">검색 결과를 불러오지 못했어요.</p>
          ) : movies.length === 0 ? (
            <p className="mt-4 text-(--text)">검색 결과가 없어요.</p>
          ) : (
            <ul className="m-0 mt-6 flex list-none flex-col gap-6 p-0">
              {movies.map((movie) => {
                const posterUrl = getTmdbPosterUrl(movie.poster_path);

                return (
                <li
                  key={movie.id}
                  className="flex gap-6 border-b border-(--border) pb-6"
                >
                  <Link
                    href={`/movies/${movie.id}`}
                    className="w-32 shrink-0"
                  >
                    {posterUrl ? (
                      <img
                        src={posterUrl}
                        alt={`${movie.title} 포스터`}
                        className="aspect-[2/3] w-full rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-(--code-bg) text-sm text-(--text)">
                        이미지 없음
                      </div>
                    )}
                  </Link>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-(--text-h)">
                      <Link
                        href={`/movies/${movie.id}`}
                      >
                        {movie.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm">{movie.original_title}</p>
                    <p className="mt-1 text-xs">{movie.release_date}</p>
                    <p className="mt-3 text-sm leading-relaxed">
                      {movie.overview}
                    </p>
                    <div className="mt-3">
                      <BookmarkButton movieId={movie.id} />
                    </div>
                  </div>
                </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
