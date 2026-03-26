import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between px-4 py-3 bg-white shadow-sm">
      {/* 左: ハンバーガーメニュー */}
      <button
        className="flex flex-col justify-center gap-1.5 w-8 h-8 z-10"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="メニューを開く"
      >
        <span className="block w-6 h-0.5 bg-gray-700" />
        <span className="block w-6 h-0.5 bg-gray-700" />
        <span className="block w-6 h-0.5 bg-gray-700" />
      </button>

      {/* 中央: ロゴ (absolute で viewport 水平中央に固定) */}
      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 text-xl font-bold text-orange-500 tracking-widest"
      >
        Tiara
      </Link>

      {/* 右: ログインボタン */}
      <Link
        href="/login"
        className="z-10 text-sm font-medium text-white bg-orange-500 px-3 py-1.5 rounded-full hover:bg-orange-600 transition-colors"
      >
        ログイン
      </Link>

      {/* ドロワーメニュー */}
      {menuOpen && (
        <nav className="absolute top-full left-0 w-full bg-white shadow-md z-20 flex flex-col py-4">
          <Link href="/" className="px-6 py-3 text-sm text-gray-700 hover:bg-gray-50">
            トップ
          </Link>
          <Link href="/jobs" className="px-6 py-3 text-sm text-gray-700 hover:bg-gray-50">
            求人を探す
          </Link>
          <Link href="/entry" className="px-6 py-3 text-sm text-gray-700 hover:bg-gray-50">
            応募する
          </Link>
        </nav>
      )}
    </header>
  );
}
