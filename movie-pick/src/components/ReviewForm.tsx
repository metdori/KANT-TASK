import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ReviewInput } from "../types";

type Props = {
  onAdd: (input: ReviewInput) => void; // 등록 시 부모에게 입력값 전달
};

export default function ReviewForm({ onAdd }: Props) {
  const [author, setAuthor] = useState(""); // 닉네임
  const [rating, setRating] = useState(5); // 별점 (처음엔 5점)
  const [comment, setComment] = useState(""); // 내용
  const [message, setMessage] = useState(""); // 안내 문구

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault(); // 폼 제출 기본 동작(새로고침) 막기

    // 닉네임 또는 내용이 비어 있으면 등록 안 함
    if (!author.trim() || !comment.trim()) {
      setMessage("닉네임과 내용을 모두 입력해 주세요.");
      return;
    }

    // ReviewInput 모양으로 부모(App)에게 전달
    onAdd({ author: author.trim(), rating, comment: comment.trim() });

    // 폼 초기화
    setAuthor("");
    setRating(5);
    setComment("");
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 rounded-xl bg-slate-800 p-5">
      <h4 className="text-lg font-bold">리뷰 작성</h4>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="닉네임"
          className="flex-1 rounded-lg bg-slate-900 px-3 py-2"
        />
        {/* select 의 값은 항상 문자열로 들어와서 Number 로 숫자 변환 */}
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="rounded-lg bg-slate-900 px-3 py-2"
        >
          <option value={5}>★★★★★ (5)</option>
          <option value={4}>★★★★☆ (4)</option>
          <option value={3}>★★★☆☆ (3)</option>
          <option value={2}>★★☆☆☆ (2)</option>
          <option value={1}>★☆☆☆☆ (1)</option>
        </select>
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="리뷰 내용을 입력하세요"
        rows={3}
        className="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2"
      />

      {/* 안내 문구 (있을 때만) */}
      {message && <p className="mt-2 text-sm text-rose-400">{message}</p>}

      <button className="mt-3 cursor-pointer rounded-lg bg-amber-400 px-4 py-2 font-bold text-slate-900">
        등록
      </button>
    </form>
  );
}
