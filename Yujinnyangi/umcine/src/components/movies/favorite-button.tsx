import Link from "next/link";
import {
  useAddFavoriteMutation,
  useIsFavoriteQuery,
  useRemoveFavoriteMutation,
} from "../../hooks/use-favorites";
import { useAuthStore } from "../../stores/auth-store";

const buttonClass =
  "w-fit cursor-pointer rounded-md border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40";

export function FavoriteButton({ movieId }: { movieId: number }) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const favoriteQuery = useIsFavoriteQuery(movieId);
  const addMutation = useAddFavoriteMutation(movieId);
  const removeMutation = useRemoveFavoriteMutation(movieId);

  if (!accessToken) {
    return (
      <Link href="/login" className="w-fit text-sm text-indigo-300 underline">
        로그인하고 즐겨찾기 추가
      </Link>
    );
  }

  const isPending = addMutation.isPending || removeMutation.isPending;
  const isFavorite = favoriteQuery.data === true;

  return (
    <button
      type="button"
      className={buttonClass}
      disabled={favoriteQuery.isLoading || isPending}
      onClick={() =>
        isFavorite ? removeMutation.mutate() : addMutation.mutate()
      }
    >
      {isFavorite ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기 추가"}
    </button>
  );
}
