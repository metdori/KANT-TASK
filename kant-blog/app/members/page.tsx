import { getMembers } from "@/lib/members";
import Link from "next/link";

export default async function MembersPage() {
  // 회원 목록 조회
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const members = await getMembers();

  return (
    <div>
      <h1>회원 목록</h1>
      <p>
        <Link href="/members/new">회원가입</Link>
      </p>

      {/* 회원이 없으면 안내문구, 있으면 표 */}
      {members.length === 0 ? (
        <p>가입한 회원이 없습니다.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>이메일</th>
              <th>이름</th>
              <th>가입일</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.email}</td>
                <td>{member.name}</td>
                <td>{member.created_at.toLocaleDateString("ko-KR")}</td>
                <td>
                  <Link href={`/members/${member.id}/edit`}>수정</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
