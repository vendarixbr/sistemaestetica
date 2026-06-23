import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Plus, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-zinc-50">
        <Outlet />
      </main>
    </div>
  );
}

function Sidebar() {
  const { location } = useRouterState();
  const pathname = location.pathname;

  const nav = [
    { label: "Minhas Páginas", to: "/admin" as const, icon: LayoutDashboard, exact: true },
    { label: "Nova Página",    to: "/admin/new" as const, icon: Plus,            exact: false },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-zinc-800">
        <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center">
          <ExternalLink className="h-4 w-4 text-zinc-900" />
        </div>
        <span className="text-white font-semibold tracking-tight text-lg">beinflux</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map((item) => {
          const isActive = item.exact
            ? pathname === item.to || pathname === item.to + "/"
            : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-400 hover:bg-zinc-800/60 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-zinc-800">
        <p className="text-xs text-zinc-600">beinflux © {new Date().getFullYear()}</p>
      </div>
    </aside>
  );
}
