import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createRating,
  deleteRating,
  getMemberRatings,
  updateRating,
  type Rating,
  type RatingRequest,
} from "../api/ratings/ratings";
import { useAuthStore } from "../stores/auth-store";
import { getMemberIdFromToken } from "../utils/auth/get-member-id";

export function useMemberId() {
  const accessToken = useAuthStore((state) => state.accessToken);
  return getMemberIdFromToken(accessToken);
}

const ratingsKey = (memberId: number | null) =>
  ["members", memberId, "ratings"] as const;

// 로그인한 회원의 전체 평점 목록
export function useMyRatingsQuery() {
  const memberId = useMemberId();

  return useQuery({
    queryKey: ratingsKey(memberId),
    queryFn: () => getMemberRatings(memberId as number),
    enabled: memberId !== null,
    staleTime: 60 * 1000,
    retry: false,
  });
}

export function useCreateRatingMutation(movieId: number) {
  const queryClient = useQueryClient();
  const memberId = useMemberId();

  return useMutation({
    mutationFn: (body: RatingRequest) => createRating({ movieId, ...body }),
    // 응답에는 ratingId만 있고 생성 시각 등을 알 수 없어서 다시 조회해요.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ratingsKey(memberId) });
      alert("평점을 등록했어요.");
    },
    onError: () => {
      alert("평점 등록에 실패했어요. 다시 시도해 주세요.");
    },
  });
}

export function useUpdateRatingMutation(ratingId: number) {
  const queryClient = useQueryClient();
  const memberId = useMemberId();

  return useMutation({
    mutationFn: (body: RatingRequest) => updateRating(ratingId, body),
    // 응답 result가 null이라 다시 조회해서 서버의 수정 시각까지 반영해요.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ratingsKey(memberId) });
      alert("평점을 수정했어요.");
    },
    onError: () => {
      alert("평점 수정에 실패했어요. 다시 시도해 주세요.");
    },
  });
}

export function useDeleteRatingMutation(ratingId: number) {
  const queryClient = useQueryClient();
  const memberId = useMemberId();

  return useMutation({
    mutationFn: () => deleteRating(ratingId),
    // 삭제는 결과를 알고 있으니 캐시에서 바로 지워요.
    onSuccess: () => {
      queryClient.setQueryData<Rating[]>(ratingsKey(memberId), (prev) =>
        prev?.filter((rating) => rating.ratingId !== ratingId),
      );
      alert("평점을 삭제했어요.");
    },
    onError: () => {
      alert("평점 삭제에 실패했어요. 다시 시도해 주세요.");
    },
  });
}
