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
// 불러오기 상태 : 불러오는 중 / 성공 / 실패
export type LoadStatus = "loading" | "success" | "error";

// 지금 보이는 화면 : 목록 / 상세
export type ViewMode = "list" | "detail";

// 리뷰 작성 폼 입력값 (id 는 코드가 만들어주니까 제외)
export type ReviewInput = {
  author: string; // 닉네임
  rating: number; // 별점 1~5
  comment: string; // 내용
};
// 장르 필터 선택값 : 장르 4개 또는 "전체"
export type GenreOption = Genre | "전체";

// 목록 탭 : 전체 / 찜
export type Tab = "all" | "favorites";
