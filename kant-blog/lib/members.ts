import { connection } from "next/server";
import { pool } from "./db";
import { Member } from "./types";

// 회원 번호가 올바른지 검사 (1이상 정수)
export function isVaildMemberId(id: number): boolean {
  return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

// 회원 목록 (최신 가입 순)
export async function getMembers(): Promise<Member[]> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

// 회원 한 명 조회
export async function getMember(id: number): Promise<Member | undefined> {
  if (!isVaildMemberId(id)) return undefined;

  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
