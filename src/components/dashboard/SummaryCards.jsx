import { useApp } from "@/context/AppContext";

const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function SummaryCards() {
  const { state } = useApp();
  const txs = state.transactions;

  const income   = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance  = income - expenses;

  const cards = [
    {
      label: "Total Balance",
      value: fmt(balance),
      change: "+2.4%",
      positive: true,
      icon: <WalletIcon />,
      gradient: "from-violet-600 to-violet-800",
      bg: "bg-violet-50",
      text: "text-violet-700",
    },
    {
      label: "Total Income",
      value: fmt(income),
      change: "+8.1%",
      positive: true,
      icon: <IncomeIcon />,
      gradient: "from-emerald-500 to-emerald-700",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
    },
    {
      label: "Total Expenses",
      value: fmt(expenses),
      change: "+3.2%",
      positive: false,
      icon: <ExpenseIcon />,
      gradient: "from-rose-500 to-rose-700",
      bg: "bg-rose-50",
      text: "text-rose-700",
    },
    {
      label: "Savings Rate",
      value: income > 0 ? `${Math.round((balance / income) * 100)}%` : "0%",
      change: "vs last month",
      positive: true,
      icon: <SavingsIcon />,
      gradient: "from-amber-500 to-amber-700",
      bg: "bg-amber-50",
      text: "text-amber-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center ${c.text}`}>
              {c.icon}
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${c.positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {c.change}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{c.value}</p>
          <p className="text-xs text-gray-500">{c.label}</p>
        </div>
      ))}
    </div>
  );
}

const WalletIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 4a2 2 0 012-2h12a2 2 0 012 2v1H2V4zM2 7h16v9a2 2 0 01-2 2H4a2 2 0 01-2-2V7zm11 3a1 1 0 100 2h1a1 1 0 100-2h-1z"/>
  </svg>
);
const IncomeIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd"/>
  </svg>
);
const ExpenseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd"/>
  </svg>
);
const SavingsIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
  </svg>
);