import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addFavorite,
  getFavorites,
  getIsFavorite,
  removeFavorite,
  type Favorite,
} from "../api/favorites/favorites";
import { useAuthStore } from "../stores/auth-store";

const favoritesKey = ["favorites", "list"] as const;
const favoriteStatusKey = (movieId: number) =>
  ["favorites", "status", movieId] as const;

// 마이페이지: 내 즐겨찾기 목록
export function useFavoritesQuery() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: favoritesKey,
    queryFn: getFavorites,
    enabled: Boolean(accessToken),
    staleTime: 60 * 1000,
    retry: false,
  });
}

// 영화 상세: 이 영화를 즐겨찾기했는지
export function useIsFavoriteQuery(movieId: number) {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: favoriteStatusKey(movieId),
    queryFn: () => getIsFavorite(movieId),
    enabled: Boolean(accessToken),
    staleTime: 60 * 1000,
    retry: false,
  });
}

export function useAddFavoriteMutation(movieId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => addFavorite(movieId),
    onSuccess: () => {
      // 여부는 결과를 알고 있으니 바로 반영하고, 목록은 새 항목 정보가 없어 다시 조회해요.
      queryClient.setQueryData(favoriteStatusKey(movieId), true);
      queryClient.invalidateQueries({ queryKey: favoritesKey });
    },
    onError: () => {
      alert("즐겨찾기 추가에 실패했어요. 다시 시도해 주세요.");
    },
  });
}

export function useRemoveFavoriteMutation(movieId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => removeFavorite(movieId),
    onSuccess: () => {
      queryClient.setQueryData(favoriteStatusKey(movieId), false);
      queryClient.setQueryData<Favorite[]>(favoritesKey, (prev) =>
        prev?.filter((favorite) => favorite.movieId !== movieId),
      );
    },
    onError: () => {
      alert("즐겨찾기 삭제에 실패했어요. 다시 시도해 주세요.");
    },
  });
}
