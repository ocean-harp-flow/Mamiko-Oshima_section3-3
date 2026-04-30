// src/components/Detail.tsx
"use client";
import { useState, useEffect } from "react";
import Link from 'next/link';
import { useParams } from 'next/navigation';
import type { Transaction } from "../data"; // ← ③ data.ts を引っ越しさせればエラー消えます！

export function Detail() {
  const { id } = useParams<{ id: string }>();
  const [selectedItem, setSelectedItem] = useState<Transaction | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [editDate, setEditDate] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editType, setEditType] = useState<"income" | "expense">("expense");

  useEffect(() => {
    fetch(`http://localhost:3001/transactions/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("データがありません");
        return res.json();
      })
      .then((data) => {
        setSelectedItem(data);
        setEditDate(data.date);
        setEditTitle(data.title);
        setEditAmount(data.amount.toString());
        setEditType(data.type);
      })
      .catch((err) => console.error("取得エラー:", err));
  }, [id]);

  if (!selectedItem) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <p className="text-gray-500 mb-4">データを読み込み中、または見つかりませんでした💦</p>
        <Link to="/" className="text-blue-500 hover:underline">一覧に戻る</Link>
      </div>
    );
  }

  const handleSave = () => {
    const updatedItem = {
      ...selectedItem,
      date: editDate,
      title: editTitle,
      amount: Number(editAmount),
      type: editType,
    };

    fetch(`http://localhost:3001/transactions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedItem),
    })
      .then((res) => res.json())
      .then((data) => {
        setSelectedItem(data);
        setIsEditing(false);
        alert("データをサーバーに上書き保存しました！✨");
      })
      .catch((err) => console.error("更新エラー:", err));
  };

  return (
    // 🌟 全体の背景をホーム画面とお揃いのグレーに！
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
          🔍 家計簿の詳細ページ
        </h2>
        
        {/* 🌟 詳細データを表示する白いカード */}
        <div className="bg-white p-8 rounded-xl shadow-md mb-6">
          
          {isEditing ? (
            <div className="flex flex-col gap-4">
              <label className="text-sm font-semibold text-gray-600">日付
                <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} 
                  className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
              </label>
              <label className="text-sm font-semibold text-gray-600">内容
                <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} 
                  className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
              </label>
              <label className="text-sm font-semibold text-gray-600">金額
                <input type="number" value={editAmount} onChange={(e) => setEditAmount(e.target.value)} 
                  className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
              </label>
              <label className="text-sm font-semibold text-gray-600">種類
                <select value={editType} onChange={(e) => setEditType(e.target.value as "income" | "expense")}
                  className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none bg-white">
                  <option value="expense">出金</option>
                  <option value="income">入金</option>
                </select>
              </label>
              <div className="flex gap-3 mt-4">
                <button onClick={handleSave} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                  保存する
                </button>
                <button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="border-b pb-2"><span className="text-gray-500 text-sm block">日付</span><span className="font-semibold text-lg">{selectedItem.date}</span></div>
              <div className="border-b pb-2"><span className="text-gray-500 text-sm block">内容</span><span className="font-semibold text-lg">{selectedItem.title}</span></div>
              <div className="border-b pb-2"><span className="text-gray-500 text-sm block">金額</span><span className="font-semibold text-lg">{selectedItem.amount.toLocaleString()}円</span></div>
              <div className="border-b pb-2"><span className="text-gray-500 text-sm block">種類</span>
                <span className={`font-semibold text-lg ${selectedItem.type === "income" ? "text-green-600" : "text-red-500"}`}>
                  {selectedItem.type === "income" ? "入金" : "出金"}
                </span>
              </div>
              <button onClick={() => setIsEditing(true)} className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-sm transition-colors w-full">
                ✏️ 更新（編集）する
              </button>
            </div>
          )}

        </div>

        {/* 🌟 戻るボタンも可愛く！ */}
        <div className="text-center">
          <Link to="/" className="inline-block text-blue-600 hover:text-blue-800 font-bold bg-white px-6 py-3 rounded-full shadow-sm transition-colors">
            ⬅️ 一覧画面に戻る
          </Link>
        </div>
      </div>
    </div>
  );
}