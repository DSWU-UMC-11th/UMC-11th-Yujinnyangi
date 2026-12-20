"use client";

import { useState, type SubmitEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../../api/members/me";
import { useAuthStore } from "../../stores/auth-store";
import { FavoriteMovieList } from "../../components/movies/favorite-movie-list";
import { useUpdateMeMutation } from "../../hooks/use-update-me-mutation";

const inputClass =
  "w-full rounded-md border border-(--border) bg-transparent px-3 py-2 text-(--text-h) outline-none focus:border-indigo-500";
const errorClass = "mt-1 text-sm text-red-500";
const primaryButtonClass =
  "rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40";
const secondaryButtonClass =
  "rounded-md border border-(--border) px-4 py-2 text-(--text-h)";

export function MyPage() {
  const accessToken = useAuthStore((state) => state.accessToken);
  // Header와 같은 query key라서 캐시를 공유함
  const meQuery = useQuery({
    queryKey: ["members", "me"],
    queryFn: getMe,
    enabled: Boolean(accessToken),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const updateMeMutation = useUpdateMeMutation();
  const [isEditing, setIsEditing] = useState(false);
  const [nickname, setNickname] = useState("");

  const trimmedNickname = nickname.trim();
  const isNicknameValid =
    trimmedNickname.length >= 2 && trimmedNickname.length <= 12;
  const showNicknameError = nickname.length > 0 && !isNicknameValid;

  const profile = meQuery.data;

  if (!accessToken) {
    return (
      <main className="mx-auto w-full max-w-md p-10 text-left">
        <p>로그인이 필요해요.</p>
      </main>
    );
  }

  if (meQuery.isLoading) {
    return (
      <main className="mx-auto w-full max-w-md p-10 text-left">
        <p>불러오는 중이에요.</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="mx-auto w-full max-w-md p-10 text-left">
        <p>내 정보를 불러오지 못했어요.</p>
      </main>
    );
  }

  const handleStartEdit = () => {
    setNickname(profile.nickname);
    setIsEditing(true);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isNicknameValid || updateMeMutation.isPending) return;

    updateMeMutation.mutate(
      { nickname: trimmedNickname },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  return (
    <main className="mx-auto w-full max-w-md p-10 text-left">
      <h1 className="mb-6 text-2xl font-bold text-(--text-h)">내 정보</h1>

      {isEditing ? (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div>
            <span className="mb-1 block text-(--text-h)">이메일</span>
            <p>{profile.email}</p>
          </div>
          <div>
            <label htmlFor="nickname" className="mb-1 block text-(--text-h)">
              닉네임
            </label>
            <input
              id="nickname"
              type="text"
              className={inputClass}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            {showNicknameError && (
              <p className={errorClass}>닉네임은 2자 이상 12자 이하여야 해요.</p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!isNicknameValid || updateMeMutation.isPending}
              className={primaryButtonClass}
            >
              {updateMeMutation.isPending ? "저장 중" : "저장"}
            </button>
            <button
              type="button"
              className={secondaryButtonClass}
              onClick={() => setIsEditing(false)}
            >
              취소
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <div>
            <span className="mb-1 block text-(--text-h)">이메일</span>
            <p>{profile.email}</p>
          </div>
          <div>
            <span className="mb-1 block text-(--text-h)">닉네임</span>
            <p>{profile.nickname}</p>
          </div>
          <div>
            <button
              type="button"
              className={primaryButtonClass}
              onClick={handleStartEdit}
            >
              수정
            </button>
          </div>
        </div>
      )}

      <FavoriteMovieList />
    </main>
  );
}
