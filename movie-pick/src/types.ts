// 장르
export type Genre = "SF" | "드라마" | "액션" | "판타지";

// 관람 등급
export type AgeRating = "전체" | "12세" | "15세" | "청불";

// 상영 상태
export type ShowStatus = "상영중" | "상영예정" | "상영종료";

// 출연진
export type CastMember = {
  name: string;
  role: string;
};

// 리뷰
export type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
};

// 영화
export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  runtime: number;
  ageRating: AgeRating;
  status: ShowStatus;
  director: string;
  synopsis: string;
  cast: CastMember[];
  reviews: Review[];
  poster: string;
};
