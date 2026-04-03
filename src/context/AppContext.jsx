import { createContext, useContext, useReducer, useEffect } from "react";
import { initialTransactions } from "@/data/mockData";

const AppContext = createContext(null);

const LS_KEY = "finsight_transactions";

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "ADD_TRANSACTION":
      const newTx = { ...action.payload, id: Date.now() };
      return { ...state, transactions: [newTx, ...state.transactions] };
    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case "SET_ACTIVE_PAGE":
      return { ...state, activePage: action.payload };
    default:
      return state;
  }
}

const saved = localStorage.getItem(LS_KEY);

const initialState = {
  transactions: saved ? JSON.parse(saved) : initialTransactions,
  role: "admin",
  activePage: "dashboard",
  filters: { search: "", category: "all", type: "all", sort: "date-desc" },
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(state.transactions));
  }, [state.transactions]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);