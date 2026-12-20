import type { Metadata } from "next";
import { SearchPage } from "../../screens/movies/search-page";

interface SearchRouteProps {
  searchParams: Promise<{ query?: string | string[] }>;
}

export const metadata: Metadata = { title: "영화 검색" };

export default async function SearchRoute({ searchParams }: SearchRouteProps) {
  const { query } = await searchParams;

  return <SearchPage query={typeof query === "string" ? query : undefined} />;
}
