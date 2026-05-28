import { Home, User, LogOut } from "lucide-react";
import { User as UserType } from "../types";

interface NavigationProps {
  currentUser: UserType | null;
  onNavigateHome: () => void;
  onNavigateProfile: () => void;
  onLogout: () => void;
}

export function Navigation({
  currentUser,
  onNavigateHome,
  onNavigateProfile,
  onLogout,
}: NavigationProps) {
  if (!currentUser) return null;

  return (
    <nav className="sticky top-0 z-50 bg-[#fffbf5] border-b border-border shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={onNavigateHome}
            className="text-xl text-foreground hover:text-primary transition-colors"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Memory
          </button>

          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
            >
              <Home size={20} />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            <button
              onClick={onNavigateProfile}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
            >
              <User size={20} />
              <span className="hidden sm:inline">{currentUser.fullName}</span>
            </button>

            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors px-3 py-2 rounded-lg hover:bg-accent"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}