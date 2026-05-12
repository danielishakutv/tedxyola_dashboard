import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./theme-toggle";
import { MobileSidebar } from "./mobile-sidebar";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
      <MobileSidebar />

      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search speakers, events, sponsors…"
          className="pl-9 bg-muted/40"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <ThemeToggle />
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
          <Bell className="size-4" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" />
        </Button>
        <div className="ml-1 flex items-center gap-2 pl-2 border-l">
          <Avatar className="size-8">
            <AvatarImage src="https://i.pravatar.cc/100?img=68" alt="User" />
            <AvatarFallback>TY</AvatarFallback>
          </Avatar>
          <div className="hidden text-sm leading-tight md:block">
            <p className="font-medium">Curator</p>
            <p className="text-xs text-muted-foreground">TEDxYola team</p>
          </div>
        </div>
      </div>
    </header>
  );
}
