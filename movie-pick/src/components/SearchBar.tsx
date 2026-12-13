type Props = {
  value: string; // 지금 검색어 (App 의 keyword)
  onChange: (value: string) => void; // 입력할 때마다 부모에게 새 검색어 전달
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)} // 입력된 글자를 부모의 setKeyword 로 전달
      placeholder="영화 제목 검색"
      className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-slate-100 placeholder:text-slate-500"
    />
  );
}
