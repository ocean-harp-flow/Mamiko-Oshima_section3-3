// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { TransactionItem } from "./components/TransactionItem";
import { Detail } from "./components/Detail";
import type { Transaction } from "./data";

function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [inputDate, setInputDate] = useState("");
  const [inputTitle, setInputTitle] = useState("");
  const [inputAmount, setInputAmount] = useState("");
  const [inputType, setInputType] = useState<"income" | "expense">("expense");

  useEffect(() => {
    fetch("http://localhost:3001/transactions")
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((error) => console.error("取得エラー:", error));
  }, []);

  const handleAdd = () => {
    if (!inputDate || !inputTitle || !inputAmount) {
      alert("全部入力してね！");
      return;
    }

    const newItem: Transaction = {
      id: Math.random().toString(),
      date: inputDate,
      title: inputTitle,
      amount: Number(inputAmount),
      type: inputType,
    };

    fetch("http://localhost:3001/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    })
      .then((res) => res.json())
      .then((savedItem) => {
        setTransactions([...transactions, savedItem]);
        setInputTitle("");
        setInputAmount("");
      })
      .catch((error) => console.error("保存エラー:", error));
  };

  const totalIncome = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    // 🌟 全体を囲む箱をTailwindでスタイリング！背景色をほんのりグレーに。
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans">
      <div className="max-w-xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-2">
          📖 はじめての家計簿アプリ
        </h1>
        
        {/* 🌟 入力フォームのカードデザイン */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h3 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">📝 新しい入出金を記録</h3>
          <div className="flex flex-col gap-4">
            <label className="text-sm font-semibold text-gray-600">日付
              <input type="date" value={inputDate} onChange={(e) => setInputDate(e.target.value)} 
                className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
            </label>
            <label className="text-sm font-semibold text-gray-600">タイトル
              <input type="text" placeholder="例：スーパー" value={inputTitle} onChange={(e) => setInputTitle(e.target.value)} 
                className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
            </label>
            <label className="text-sm font-semibold text-gray-600">金額 (円)
              <input type="number" placeholder="例：3000" value={inputAmount} onChange={(e) => setInputAmount(e.target.value)} 
                className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none" />
            </label>
            <label className="text-sm font-semibold text-gray-600">種類
              <select value={inputType} onChange={(e) => setInputType(e.target.value as "income" | "expense")}
                className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none bg-white">
                <option value="expense">出金</option>
                <option value="income">入金</option>
              </select>
            </label>
            <button onClick={handleAdd} 
              className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-sm transition-colors duration-200">
              追加する！
            </button>
          </div>
        </div>

        {/* 🌟 今月のまとめカードデザイン */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-sm mb-8 border border-blue-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">今月のまとめ</h2>
          <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-3">
            <p className="text-green-600 font-bold flex items-center gap-1">🟢 入金合計</p>
            <p className="text-green-600 font-bold text-lg">{totalIncome.toLocaleString()}円</p>
          </div>
          <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-3">
            <p className="text-red-500 font-bold flex items-center gap-1">🔴 出金合計</p>
            <p className="text-red-500 font-bold text-lg">{totalExpense.toLocaleString()}円</p>
          </div>
          <div className="flex justify-between items-center bg-blue-600 p-4 rounded-lg shadow-md text-white mt-4">
            <h2 className="font-bold text-xl">💰 残高</h2>
            <h2 className="font-bold text-2xl">{balance.toLocaleString()}円</h2>
          </div>
        </div>

        {/* 🌟 履歴リスト */}
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">入出金履歴</h2>
        <ul className="flex flex-col gap-3">
          {transactions.map((dataItem) => (
            <Link to={`/detail/${dataItem.id}`} key={dataItem.id} className="block hover:scale-[1.02] transition-transform duration-200">
              {/* 簡易的にここでリストの見た目を整えます */}
              <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 flex justify-between items-center"
                  style={{ borderLeftColor: dataItem.type === "income" ? "#10B981" : "#EF4444" }}>
                <div>
                  <p className="text-xs text-gray-500 mb-1">{dataItem.date}</p>
                  <p className="font-bold text-gray-800">{dataItem.title}</p>
                </div>
                <p className={`font-bold text-lg ${dataItem.type === "income" ? "text-green-600" : "text-red-500"}`}>
                  {dataItem.type === "income" ? "+" : "-"}{dataItem.amount.toLocaleString()}円
                </p>
              </li>
            </Link>
          ))}
        </ul>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;