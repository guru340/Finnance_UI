import React from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
  SidebarGroupLabel, SidebarHeader, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceTrend from "@/components/dashboard/BalanceTrend";
import SpendingBreakdown from "@/components/dashboard/SpendingBreakdown";
import Insights from "@/components/dashboard/Insights";
import TransactionTable from "@/components/transactions/TransactionTable";

/* ── Icons ── */
function GridIcon()     { return <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor"/></svg>; }
function TxIcon()       { return <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h8M2 12h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>; }
function InsightIcon()  { return <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none"><path d="M2 12L6 7l3 3 2-4 3 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function SettingsIcon() { return <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>; }
function LogoutIcon()   { return <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none"><path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>; }

const navItems = [
  { key: "dashboard",    label: "Dashboard",    icon: GridIcon },
  { key: "transactions", label: "Transactions", icon: TxIcon },
  { key: "insights",     label: "Insights",     icon: InsightIcon },
];

/* ── Inner app (needs context) ── */
function AppShell() {
  const { state, dispatch } = useApp();
  const { activePage, role } = state;

  const setPage = (key) => dispatch({ type: "SET_ACTIVE_PAGE", payload: key });
  const setRole = (r)   => dispatch({ type: "SET_ROLE", payload: r });

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-gray-50">

        {/* ── Sidebar ── */}
        <Sidebar className="border-r-0">
          <div className="h-full flex flex-col bg-[#131525] border-r border-[#252a45]">
            <SidebarHeader className="p-5 border-b border-[#252a45]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-white text-sm font-bold shrink-0">F</div>
                <p className="text-[15px] font-semibold tracking-wide text-white">FinSight</p>
              </div>
            </SidebarHeader>

            <SidebarContent className="flex-1 py-4 px-3">
              <SidebarGroup>
                <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-gray-600 font-medium px-2 mb-1">
                  Navigation
                </SidebarGroupLabel>
                <SidebarMenu>
                  {navItems.map(({ key, label, icon: Icon }) => (
                    <SidebarMenuItem key={key}>
                      <SidebarMenuButton onClick={() => setPage(key)} isActive={activePage === key}
                        className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[13px] transition-all
                          ${activePage === key ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}>
                        <Icon /><span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>

              {/* Role switcher */}
              <SidebarGroup className="mt-6">
                <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-gray-600 font-medium px-2 mb-2">
                  Role
                </SidebarGroupLabel>
                <div className="px-2">
                  <div className="flex rounded-lg overflow-hidden border border-[#252a45] p-0.5 gap-0.5">
                    {["admin", "viewer"].map(r => (
                      <button key={r} onClick={() => setRole(r)}
                        className={`flex-1 py-1.5 rounded-md text-[11px] font-medium transition-all capitalize
                          ${role === r ? "bg-violet-600 text-white" : "text-gray-500 hover:text-gray-300"}`}>
                        {r}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-600 mt-2 px-0.5">
                    {role === "admin" ? "Can add, edit & delete" : "Read-only access"}
                  </p>
                </div>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="p-3 border-t border-[#252a45]">
              {/* Upgrade */}
              <div className="rounded-xl p-3.5 bg-[#1a1630] border border-violet-900/40 mb-3">
                <p className="text-white text-[13px] font-medium mb-1">Switch to Pro</p>
                <p className="text-gray-500 text-[11px] leading-relaxed mb-2">Unlock advanced analytics.</p>
                <button className="w-full py-1.5 text-[11px] font-medium rounded-md bg-violet-900/40 text-violet-300 border border-violet-700/50 hover:bg-violet-900/60 transition-colors">
                  Upgrade now
                </button>
              </div>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[12px] text-gray-600 hover:text-gray-400 hover:bg-white/5 transition-all">
                    <SettingsIcon /><span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[12px] text-gray-600 hover:text-gray-400 hover:bg-white/5 transition-all">
                    <LogoutIcon /><span>Log out</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </div>
        </Sidebar>

        {/* ── Main ── */}
        <main className="flex-1 overflow-y-auto">
          {/* Top bar */}
          <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-gray-100 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors" />
              <h1 className="text-sm font-semibold text-gray-900 capitalize">{activePage}</h1>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${role === "admin" ? "bg-violet-100 text-violet-700" : "bg-gray-100 text-gray-600"}`}>
                {role === "admin" ? "Admin" : "Viewer"}
              </span>
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-[10px] font-bold">
                {role === "admin" ? "A" : "V"}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6 max-w-7xl">
            {/* Dashboard */}
            {activePage === "dashboard" && (
              <>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Good morning 👋</h2>
                  <p className="text-sm text-gray-400 mt-0.5">Here's your financial overview</p>
                </div>
                <SummaryCards />
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                  <div className="xl:col-span-2"><BalanceTrend /></div>
                  <SpendingBreakdown />
                </div>
              </>
            )}

            {/* Transactions */}
            {activePage === "transactions" && (
              <>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Transactions</h2>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {role === "viewer" ? "Viewing all transactions (read-only)" : "Manage your transactions"}
                  </p>
                </div>
                <TransactionTable />
              </>
            )}

            {/* Insights */}
            {activePage === "insights" && (
              <>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Insights</h2>
                  <p className="text-sm text-gray-400 mt-0.5">Observations from your financial data</p>
                </div>
                <Insights />
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                  <BalanceTrend />
                  <SpendingBreakdown />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

/* ── Root export ── */
const Dashboard = () => (
  <AppProvider>
    <AppShell />
  </AppProvider>
);

export default Dashboard;