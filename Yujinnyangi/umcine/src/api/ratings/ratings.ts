import { apiClient } from "../api-client";
import { authApi } from "../auth-api";

export interface Rating {
  ratingId: number;
  movieId: number;
  score: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RatingRequest {
  score: number;
  comment?: string;
}

export interface CreateRatingRequest extends RatingRequest {
  movieId: number;
}

interface CommonResponse<T> {
  isSuccess: boolean;
  code: string;
  message: string;
  result: T;
}

// 공개 API라서 인증 없이 apiClient로 요청하고, 공통 응답 형식 없이 배열을 그대로 줘요.
export function getMemberRatings(memberId: number) {
  return apiClient.get(`members/${memberId}/ratings`).json<Rating[]>();
}

// result는 새로 만든 ratingId
export function createRating(body: CreateRatingRequest) {
  return authApi.post("ratings", { json: body }).json<CommonResponse<number>>();
}

export function updateRating(ratingId: number, body: RatingRequest) {
  return authApi
    .patch(`ratings/${ratingId}`, { json: body })
    .json<CommonResponse<null>>();
}

export async function deleteRating(ratingId: number) {
  await authApi.delete(`ratings/${ratingId}`);
}
