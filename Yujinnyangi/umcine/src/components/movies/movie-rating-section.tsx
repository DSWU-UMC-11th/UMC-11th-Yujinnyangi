import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import type { Rating } from "../../api/ratings/ratings";
import {
  useCreateRatingMutation,
  useDeleteRatingMutation,
  useMemberId,
  useMyRatingsQuery,
  useUpdateRatingMutation,
} from "../../hooks/use-ratings";
import { useAuthStore } from "../../stores/auth-store";

const MAX_COMMENT_LENGTH = 500;

interface RatingFormProps {
  movieId: number;
  rating: Rating | undefined;
}

function RatingForm({ movieId, rating }: RatingFormProps) {
  const [score, setScore] = useState(rating?.score ?? 0);
  const [comment, setComment] = useState(rating?.comment ?? "");

  // ratingId가 없을 때는 쓰이지 않는 값이라 0으로 둬요.
  const createMutation = useCreateRatingMutation(movieId);
  const updateMutation = useUpdateRatingMutation(rating?.ratingId ?? 0);
  const deleteMutation = useDeleteRatingMutation(rating?.ratingId ?? 0);

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;
  const isChanged =
    !rating || rating.score !== score || (rating.comment ?? "") !== comment;
  const canSubmit =
    score >= 1 && comment.length <= MAX_COMMENT_LENGTH && isChanged;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit || isPending) return;

    const body = { score, comment: comment.trim() || undefined };
    if (rating) {
      updateMutation.mutate(body);
    } else {
      createMutation.mutate(body);
    }
  };

  const handleDelete = () => {
    if (!rating || isPending) return;
    if (!confirm("평점을 삭제할까요?")) return;

    deleteMutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-1" role="group" aria-label="별점">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`${value}점`}
            aria-pressed={value <= score}
            onClick={() => setScore(value)}
            className={`cursor-pointer border-none bg-transparent p-0 text-3xl leading-none ${
              value <= score ? "text-yellow-400" : "text-white/30"
            }`}
          >
            ★
          </button>
        ))}
        <span className="ml-2 text-sm text-white/70">
          {score > 0 ? `${score}점` : "별점을 선택해 주세요"}
        </span>
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
        placeholder="후기를 남겨 보세요 (선택)"
        className="w-full rounded-md border border-white/30 bg-white/10 px-3 py-2 text-white outline-none placeholder:text-white/50 focus:border-white"
      />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={!canSubmit || isPending}
          className="cursor-pointer rounded-md border-none bg-indigo-600 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? "처리 중" : rating ? "수정" : "등록"}
        </button>
        {rating && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="cursor-pointer rounded-md border border-white/40 bg-transparent px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            삭제
          </button>
        )}
        <span
          className={`ml-auto text-sm ${
            comment.length > MAX_COMMENT_LENGTH
              ? "text-red-400"
              : "text-white/60"
          }`}
        >
          {comment.length}/{MAX_COMMENT_LENGTH}
        </span>
      </div>
    </form>
  );
}

export function MovieRatingSection({ movieId }: { movieId: number }) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const memberId = useMemberId();
  const ratingsQuery = useMyRatingsQuery();

  const myRating = ratingsQuery.data?.find(
    (rating) => rating.movieId === movieId,
  );

  return (
    <section className="mt-6 flex flex-col gap-3">
      <h2 className="text-xl text-white">내 평점</h2>
      {!accessToken || memberId === null ? (
        <p className="text-white/80">
          <Link href="/login" className="text-indigo-300 underline">
            로그인
          </Link>
          하면 평점을 남길 수 있어요.
        </p>
      ) : ratingsQuery.isLoading ? (
        <p className="text-white/80">평점을 불러오는 중이에요.</p>
      ) : ratingsQuery.isError ? (
        <p className="text-white/80">평점을 불러오지 못했어요.</p>
      ) : (
        // 평점이 생기거나 사라지면 폼의 입력 상태를 새로 시작해요.
        <RatingForm
          key={myRating?.ratingId ?? "new"}
          movieId={movieId}
          rating={myRating}
        />
      )}
    </section>
  );
}
