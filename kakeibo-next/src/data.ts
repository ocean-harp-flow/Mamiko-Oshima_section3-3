// src/data.ts

export type Transaction = {
  id: string;          // 👈 これが消えちゃってました！
  date: string;        // 👈 これも消えちゃってました！
  title: string;
  amount: number;
  type: "income" | "expense";
};

export const mockData: Transaction[] = [
  { id: "1", date: "2026-04-01", title: "お給料", amount: 250000, type: "income" },
  { id: "2", date: "2026-04-05", title: "スーパー（食材）", amount: 3500, type: "expense" },
  { id: "3", date: "2026-04-10", title: "家賃", amount: 80000, type: "expense" },
  { id: "4", date: "2026-04-11", title: "カフェ", amount: 500, type: "expense" },
];