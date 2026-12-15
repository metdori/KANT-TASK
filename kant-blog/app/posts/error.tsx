"use client";

import Link from "next/link";
import { Fragment } from "react/jsx-runtime";

export default function ErrorPage() {
  return (
    // <Fragment> : DOM 에 포함되지 않는 태그, JSX 문법, <> : 동일, import 불필요, key 못 붙임
    <>
      <h1>오류가 발생했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
    </>
  );
}
