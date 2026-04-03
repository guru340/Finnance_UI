import { useApp } from "@/context/AppContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#7c3aed","#10b981","#f59e0b","#f43f5e","#06b6d4","#8b5cf6","#ec4899","#14b8a6","#f97316","#6366f1"];

export default function SpendingBreakdown() {
  const { state } = useApp();

  const byCategory = {};
  state.transactions
    .filter(t => t.type === "expense")
    .forEach(({ category, amount }) => {
      byCategory[category] = (byCategory[category] || 0) + amount;
    });

  const data = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((s, d) => s + d.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const { name, value } = payload[0];
    return (
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-semibold text-gray-700">{name}</p>
        <p className="text-gray-500 mt-1">${value.toLocaleString()} · {Math.round((value / total) * 100)}%</p>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-900">Spending Breakdown</h3>
        <p className="text-xs text-gray-400 mt-0.5">By category</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">No expense data</div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2 max-h-40 overflow-y-auto pr-1">
            {data.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-gray-600 truncate max-w-[120px]">{d.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">{Math.round((d.value / total) * 100)}%</span>
                  <span className="font-medium text-gray-800">${d.value.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}