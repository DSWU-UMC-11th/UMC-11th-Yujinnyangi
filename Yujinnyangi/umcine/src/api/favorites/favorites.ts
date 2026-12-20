import { authApi } from "../auth-api";

export interface Favorite {
  favoriteId: number;
  movieId: number;
  createdAt: string;
}

interface CommonResponse<T> {
  isSuccess: boolean;
  code: string;
  message: string;
  result: T;
}

export async function getFavorites() {
  const response = await authApi
    .get("favorites")
    .json<CommonResponse<Favorite[]>>();
  return response.result;
}

export async function getIsFavorite(movieId: number) {
  const response = await authApi
    .get(`favorites/${movieId}`)
    .json<CommonResponse<{ isFavorite: boolean }>>();
  return response.result.isFavorite;
}

// result는 새로 만든 favoriteId
export function addFavorite(movieId: number) {
  return authApi
    .post("favorites", { json: { movieId } })
    .json<CommonResponse<number>>();
}

export async function removeFavorite(movieId: number) {
  await authApi.delete(`favorites/${movieId}`);
}
