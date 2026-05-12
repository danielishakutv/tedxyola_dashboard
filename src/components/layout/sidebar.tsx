import Link from "next/link";
import { SidebarNav } from "./sidebar-nav";

export function Sidebar() {
  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:self-start lg:border-r lg:border-sidebar-border lg:bg-sidebar">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground text-sm font-bold tracking-tight">
            x
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-sidebar-foreground">TEDxYola</span>
            <span className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">
              Repository
            </span>
          </div>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto">
        <SidebarNav />
      </div>
      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-accent/60 p-3 text-xs text-sidebar-foreground/80">
          <p className="font-semibold text-sidebar-foreground">TEDxYola 2026</p>
          <p className="mt-0.5">Igniting Possibilities · Nov 14, 2026</p>
        </div>
      </div>
    </aside>
  );
}
