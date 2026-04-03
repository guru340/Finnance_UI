import { useApp } from "@/context/AppContext";

export default function Insights() {
  const { state } = useApp();
  const txs = state.transactions;

  // Highest spending category
  const byCategory = {};
  txs.filter(t => t.type === "expense").forEach(({ category, amount }) => {
    byCategory[category] = (byCategory[category] || 0) + amount;
  });
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  // Monthly comparison (last 2 months)
  const byMonth = {};
  txs.forEach(({ date, amount, type }) => {
    const key = date.slice(0, 7);
    if (!byMonth[key]) byMonth[key] = { income: 0, expenses: 0 };
    byMonth[key][type === "income" ? "income" : "expenses"] += amount;
  });
  const months = Object.keys(byMonth).sort();
  const lastTwo = months.slice(-2);
  const prev = byMonth[lastTwo[0]];
  const curr = byMonth[lastTwo[1]];
  const expChange = prev && curr ? (((curr.expenses - prev.expenses) / prev.expenses) * 100).toFixed(1) : null;

  // Largest single transaction
  const largest = [...txs].sort((a, b) => b.amount - a.amount)[0];

  // Income vs expense ratio
  const totalIncome = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const ratio = totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(0) : 0;

  const insights = [
    {
      icon: "🔥",
      label: "Top Spending Category",
      value: topCategory ? topCategory[0] : "—",
      sub: topCategory ? `$${topCategory[1].toLocaleString()} total` : "No expenses yet",
      color: "bg-rose-50 border-rose-100",
    },
    {
      icon: "📊",
      label: "Monthly Expense Change",
      value: expChange !== null ? `${expChange > 0 ? "+" : ""}${expChange}%` : "—",
      sub: lastTwo.length === 2 ? `${lastTwo[0]} → ${lastTwo[1]}` : "Need 2+ months",
      color: expChange > 0 ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100",
    },
    {
      icon: "💰",
      label: "Largest Transaction",
      value: largest ? `$${largest.amount.toLocaleString()}` : "—",
      sub: largest ? largest.description : "No transactions",
      color: "bg-violet-50 border-violet-100",
    },
    {
      icon: "⚖️",
      label: "Expense-to-Income Ratio",
      value: `${ratio}%`,
      sub: ratio < 70 ? "You're saving well" : ratio < 90 ? "Moderate spending" : "High spending alert",
      color: ratio < 70 ? "bg-emerald-50 border-emerald-100" : ratio < 90 ? "bg-amber-50 border-amber-100" : "bg-rose-50 border-rose-100",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-900">Insights</h3>
        <p className="text-xs text-gray-400 mt-0.5">Key observations from your data</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {insights.map(ins => (
          <div key={ins.label} className={`rounded-xl p-4 border ${ins.color}`}>
            <div className="flex items-start gap-3">
              <span className="text-xl">{ins.icon}</span>
              <div>
                <p className="text-[11px] text-gray-500 mb-0.5">{ins.label}</p>
                <p className="text-base font-bold text-gray-900">{ins.value}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{ins.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}