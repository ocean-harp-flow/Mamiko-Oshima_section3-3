// src/components/TransactionItem.tsx

// 🌟 真犯人解決！「type」という言葉を追加しました！
import type { Transaction } from "../data";

type Props = {
  item: Transaction;
};

export function TransactionItem({ item }: Props) {
  return (
    <li style={{ margin: "10px 0", borderBottom: "1px dashed #ccc", paddingBottom: "5px" }}>
      {item.date} : {item.title} 
      ({item.type === "income" ? "入金 " : "出金 "}{item.amount}円)
    </li>
  );
}