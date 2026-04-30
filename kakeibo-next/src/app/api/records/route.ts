import { NextResponse } from 'next/server';

// これが「/api/records」にアクセスした時にデータを返す処理です
export async function GET() {
// 👇ここから下のデータ構造を、型（Transaction）に合わせて書き換え！
  const data = [
    { 
      id: "1", 
      date: "2026-04-12", 
      title: 'スーパー（食費）', 
      amount: 3000, 
      type: "expense" // ← これで「出金」になる！
    },
    { 
      id: "2", 
      date: "2026-04-15", 
      title: 'お給料', 
      amount: 200000, 
      type: "income"  // ← これで「入金」になる！
    },
    { 
      id: "3", 
      date: "2026-04-16", 
      title: 'カフェ代', 
      amount: 500, 
      type: "expense" 
    },
  ];
  
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  return NextResponse.json(data);
}