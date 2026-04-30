// src/app/page.tsx
"use client"; // ←【超重要】SWRなどクライアント側で動く機能を使う魔法の言葉！

import useSWR from 'swr';
// ↓ これを追加！
import { TransactionItem } from '../components/TransactionItem';

// --- ここを修正: fetcherを賢くする ---
const fetcher = async (url: string) => {
  const res = await fetch(url);
  
  // もしレスポンスのステータスが200番台（成功）じゃなかったら、エラーを投げる
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || 'データの取得に失敗しました');
  }
  
  return res.json();
};
// --- ここまで修正 ---

export default function Home() {
  // SWRの登場！ dataに家計簿データ、isLoadingに読み込み状態が入ります
  // URLをExpressサーバーのエンドポイントに変更
  const { data, error, isLoading } = useSWR('http://localhost:4000/api/transactions', fetcher);

  // --- ここを修正: エラー時の画面を少し親切にする ---
  if (error) {
    return (
      <div className="text-red-500 p-4 text-center mt-10 font-bold">
        🚨 エラーが発生しました: {error.message}
      </div>
    );
  }
  // --- ここまで修正 ---
  // APIでわざと1秒遅らせた効果がここで出ます！
  if (isLoading) return <div className="text-blue-500 p-4 animate-pulse font-bold text-center mt-10">読み込み中...⏳</div>;

  return (
    // Tailwind CSSで装飾！(classNameの中に書いているのがTailwindです)
    <main className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">マイ家計簿 (Next.js版✨)</h1>
      
      <ul className="space-y-4">
       {/* 古いmapは消して、新しいmapだけにする！ */}
        {data.map((record: any) => (
          <TransactionItem key={record.id} item={record} />
        ))}
      </ul>
    </main>
  );
}