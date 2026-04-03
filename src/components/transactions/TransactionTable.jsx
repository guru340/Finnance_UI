import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/mockData";
import AddEditModal from "./AddEditModel";

const CATEGORY_COLORS = {
  "Food & Dining": "bg-orange-100 text-orange-700",
  "Transport": "bg-blue-100 text-blue-700",
  "Shopping": "bg-pink-100 text-pink-700",
  "Entertainment": "bg-purple-100 text-purple-700",
  "Health": "bg-red-100 text-red-700",
  "Utilities": "bg-gray-100 text-gray-700",
  "Salary": "bg-emerald-100 text-emerald-700",
  "Freelance": "bg-teal-100 text-teal-700",
  "Investment": "bg-amber-100 text-amber-700",
  "Other": "bg-slate-100 text-slate-700",
};

export default function TransactionTable() {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const isAdmin = role === "admin";

  const [modal, setModal] = useState(null); // null | "add" | tx object

  const setFilter = (k, v) => dispatch({ type: "SET_FILTER", payload: { [k]: v } });

  // Apply filters
  let filtered = transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.search.toLowerCase());
    const matchCat  = filters.category === "all" || t.category === filters.category;
    const matchType = filters.type === "all" || t.type === filters.type;
    return matchSearch && matchCat && matchType;
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (filters.sort === "date-desc") return b.date.localeCompare(a.date);
    if (filters.sort === "date-asc")  return a.date.localeCompare(b.date);
    if (filters.sort === "amount-desc") return b.amount - a.amount;
    if (filters.sort === "amount-asc")  return a.amount - b.amount;
    return 0;
  });

  const exportCSV = () => {
    const rows = [["Date","Description","Category","Type","Amount"],
      ...filtered.map(t => [t.date, t.description, t.category, t.type, t.amount])];
    const csv = rows.map(r => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv," + encodeURIComponent(csv);
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Transactions</h3>
              <p className="text-xs text-gray-400 mt-0.5">{filtered.length} records</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-colors">
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M8 1v9M5 7l3 3 3-3M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Export
              </button>
              {isAdmin && (
                <button onClick={() => setModal("add")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-medium hover:bg-violet-700 transition-colors">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  Add
                </button>
              )}
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[160px]">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
              <input
                value={filters.search}
                onChange={e => setFilter("search", e.target.value)}
                placeholder="Search transactions…"
                className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400"
              />
            </div>
            <select value={filters.type} onChange={e => setFilter("type", e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-200">
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select value={filters.category} onChange={e => setFilter("category", e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-200">
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={filters.sort} onChange={e => setFilter("sort", e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-200">
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-2xl mb-2">🔍</p>
            <p className="text-sm font-medium text-gray-500">No transactions found</p>
            <p className="text-xs text-gray-400 mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-gray-500 font-medium">Date</th>
                  <th className="text-left px-5 py-3 text-gray-500 font-medium">Description</th>
                  <th className="text-left px-5 py-3 text-gray-500 font-medium">Category</th>
                  <th className="text-left px-5 py-3 text-gray-500 font-medium">Type</th>
                  <th className="text-right px-5 py-3 text-gray-500 font-medium">Amount</th>
                  {isAdmin && <th className="px-5 py-3" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(tx => (
                  <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">{tx.date}</td>
                    <td className="px-5 py-3.5 text-gray-800 font-medium">{tx.description}</td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${CATEGORY_COLORS[tx.category] || "bg-gray-100 text-gray-700"}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${tx.type === "income" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`px-5 py-3.5 text-right font-semibold ${tx.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                      {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                    </td>
                    {isAdmin && (
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setModal(tx)}
                            className="p-1.5 rounded-lg hover:bg-violet-50 text-violet-500 transition-colors">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M11.5 2.5a1.414 1.414 0 012 2L5 13H2v-3L11.5 2.5z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                          <button onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: tx.id })}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 transition-colors">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M3 4h10M6 4V2h4v2M5 4v9a1 1 0 001 1h4a1 1 0 001-1V4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <AddEditModal
          tx={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}