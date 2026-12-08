import type { AgeRating, Review } from "../types";

// 1. 상영시간 변환 : 분(number) → "2시간 52분"(string)
export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60); // 172 / 60 = 2.86... → 내림 → 2
  const rest = minutes % 60; // % = 나머지, 172 % 60 = 52

  // 나머지가 0이면 "3시간", 아니면 "2시간 52분"
  return rest === 0 ? `${hours}시간` : `${hours}시간 ${rest}분`;
}

// 2. 평균 평점 : 리뷰 배열 → 평균 별점(number, 소수점 첫째 자리)
export function getAverageRating(reviews: Review[]): number {
  // 리뷰가 없으면 0 (0으로 나누면 NaN 이 나와서 먼저 처리)
  if (reviews.length === 0) return 0;

  // reduce 로 별점 합계 : 5 + 4 + 5 = 14
  const sum = reviews.reduce((total, review) => total + review.rating, 0);

  // 14 / 3 = 4.666... → × 10 = 46.66 → 반올림 47 → ÷ 10 = 4.7
  return Math.round((sum / reviews.length) * 10) / 10;
}

// 3. 등급 배지 색 : 관람 등급 → Tailwind 배경색 class
export function getAgeBadgeClass(rating: AgeRating): string {
  switch (rating) {
    case "전체":
      return "bg-green-600";
    case "12세":
      return "bg-sky-600";
    case "15세":
      return "bg-amber-500";
    case "청불":
      return "bg-red-600";
  }
}
