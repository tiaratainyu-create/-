import { useState } from "react";
import { useRouter } from "next/router";

export default function SearchBox() {
  const [keyword, setKeyword] = useState("");
  const [area, setArea] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (keyword) params.set("keyword", keyword);
    if (area) params.set("area", area);
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mx-4 my-4 md:mx-0">
      <h2 className="text-base font-bold text-gray-800 mb-3">求人を検索する</h2>

      {/* キーワード */}
      <div className="mb-3">
        <label className="block text-xs text-gray-500 mb-1">キーワード</label>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="職種・店舗名など"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* エリア */}
      <div className="mb-4">
        <label className="block text-xs text-gray-500 mb-1">エリア</label>
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="">すべてのエリア</option>
          <option value="tokyo">東京</option>
          <option value="osaka">大阪</option>
          <option value="nagoya">名古屋</option>
          <option value="fukuoka">福岡</option>
        </select>
      </div>

      {/* 検索ボタン: w-full で横幅いっぱい */}
      <button
        onClick={handleSearch}
        className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold text-base hover:bg-orange-600 active:bg-orange-700 transition-colors"
      >
        検索
      </button>
    </div>
  );
}
