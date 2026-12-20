"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useLoginMutation } from "../../hooks/use-login-mutation";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-md border border-(--border) bg-transparent px-3 py-2 text-(--text-h) outline-none focus:border-indigo-500";
const errorClass = "mt-1 text-sm text-red-500";

export function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const loginMutation = useLoginMutation();

  const isEmailValid = EMAIL_REGEX.test(form.email.trim());
  const isPasswordValid = form.password.length > 0;
  const showEmailError = form.email.length > 0 && !isEmailValid;
  const canSubmit = isEmailValid && isPasswordValid;

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit || loginMutation.isPending) return;

    loginMutation.mutate({ email: form.email.trim(), password: form.password });
  };

  return (
    <main className="mx-auto w-full max-w-md p-10 text-left">
      <h1 className="mb-6 text-2xl font-bold text-(--text-h)">로그인</h1>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-(--text-h)">
            이메일
          </label>
          <input
            id="email"
            type="email"
            placeholder="example@email.com"
            className={inputClass}
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
          {showEmailError && (
            <p className={errorClass}>올바른 이메일 형식이 아니에요.</p>
          )}
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-(--text-h)">
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            className={inputClass}
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={!canSubmit || loginMutation.isPending}
          className="mt-2 rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loginMutation.isPending ? "로그인 중" : "로그인"}
        </button>
      </form>
      <p className="mt-4 text-sm">
        계정이 없나요?{" "}
        <Link href="/signup" className="text-indigo-500 underline">
          회원가입
        </Link>
      </p>
    </main>
  );
}
