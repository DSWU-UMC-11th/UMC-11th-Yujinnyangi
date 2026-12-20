import type { Metadata } from "next";
import { MovieDetailPage } from "../../../screens/movies/movie-detail-page";

interface MovieDetailRouteProps {
  params: Promise<{ movieId: string }>;
}

export const metadata: Metadata = { title: "영화 상세" };

// Server Component에서 URL 값(params)을 읽어 Client Component에 넘겨요.
export default async function MovieDetailRoute({
  params,
}: MovieDetailRouteProps) {
  const { movieId } = await params;

  return <MovieDetailPage movieId={movieId} />;
}
