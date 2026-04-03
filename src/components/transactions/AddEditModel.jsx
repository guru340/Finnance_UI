import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/mockData";

export default function AddEditModal({ tx, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!tx;

  const [form, setForm] = useState({
    date: tx?.date || new Date().toISOString().slice(0, 10),
    description: tx?.description || "",
    category: tx?.category || CATEGORIES[0],
    amount: tx?.amount || "",
    type: tx?.type || "expense",
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (isEdit) dispatch({ type: "EDIT_TRANSACTION", payload: { ...payload, id: tx.id } });
    else dispatch({ type: "ADD_TRANSACTION", payload });
    onClose();
  };

  // Close on Escape
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-gray-900">{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type toggle */}
          <div className="flex rounded-xl overflow-hidden border border-gray-200 p-1 gap-1">
            {["expense", "income"].map(t => (
              <button key={t} type="button" onClick={() => set("type", t)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all capitalize
                  ${form.type === t ? t === "expense" ? "bg-rose-500 text-white" : "bg-emerald-500 text-white" : "text-gray-500 hover:bg-gray-50"}`}>
                {t}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1.5">Description</label>
            <input
              value={form.description}
              onChange={e => set("description", e.target.value)}
              placeholder="e.g. Grocery shopping"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1.5">Amount ($)</label>
              <input
                type="number" min="0" step="0.01"
                value={form.amount}
                onChange={e => set("amount", e.target.value)}
                placeholder="0.00"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                required
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1.5">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => set("date", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={e => set("category", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition-colors">
              {isEdit ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}