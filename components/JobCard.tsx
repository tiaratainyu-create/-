import Image from "next/image";
import Link from "next/link";

type Tag = {
  label: string;
  color?: string;
};

type JobCardProps = {
  id: string;
  storeName: string;
  hourlyWage: number;
  imageUrl: string;
  tags?: Tag[];
  area?: string;
  shift?: string;
};

export default function JobCard({
  id,
  storeName,
  hourlyWage,
  imageUrl,
  tags = [],
  area,
  shift,
}: JobCardProps) {
  return (
    <Link href={`/jobs/${id}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden cursor-pointer">
        {/*
         * スマホ: 縦並び (flex-col) — 画像上・情報下
         * sm以上: 横並び (sm:flex-row)
         */}
        <div className="flex flex-col sm:flex-row">
          {/* 画像エリア: スマホは横幅いっぱい・高さ固定、sm以上は固定幅 */}
          <div className="relative w-full sm:w-32 h-40 sm:h-auto flex-shrink-0">
            <Image
              src={imageUrl}
              alt={storeName}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 128px"
            />
          </div>

          {/* 店舗情報エリア */}
          <div className="p-3 flex-1 flex flex-col justify-between">
            {/* 店舗名 */}
            <p className="text-sm font-bold text-gray-800 line-clamp-2 mb-1">
              {storeName}
            </p>

            {/* 時給 */}
            <p className="text-lg font-extrabold text-orange-500 mb-2">
              時給{" "}
              <span className="text-2xl">{hourlyWage.toLocaleString()}</span>
              <span className="text-sm font-medium">円〜</span>
            </p>

            {/* エリア・シフト */}
            {(area || shift) && (
              <div className="flex flex-wrap gap-1 text-xs text-gray-500 mb-2">
                {area && <span>{area}</span>}
                {area && shift && <span>|</span>}
                {shift && <span>{shift}</span>}
              </div>
            )}

            {/* タグ */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-auto">
                {tags.map((tag) => (
                  <span
                    key={tag.label}
                    className="text-xs bg-orange-50 text-orange-600 border border-orange-200 rounded-full px-2 py-0.5"
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
