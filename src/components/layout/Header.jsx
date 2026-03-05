import { Search, Moon, Sun, Menu, Bell } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useTasks } from "../../context/TaskContext";

export function Header({ onMenuClick }) {
    const { theme, toggleTheme } = useTheme();
    const { searchQuery, setSearchQuery } = useTasks();

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md px-4 sm:px-6 shadow-sm">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 -ml-2 rounded-md hover:bg-[var(--border)]/50 transition-colors"
                    aria-label="Open menu"
                >
                    <Menu className="h-5 w-5 text-[var(--foreground)]" />
                </button>

                <div className="flex-1 max-w-md relative hidden sm:block">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-4 w-4 text-[var(--foreground)]/50" />
                    </div>
                    <input
                        type="text"
                        className="block w-full rounded-full border border-[var(--border)] bg-[var(--card)] py-2 pl-10 pr-3 text-sm placeholder:text-[var(--foreground)]/50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all dark:bg-slate-800/50"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button className="relative p-2 rounded-full hover:bg-[var(--border)]/50 transition-colors active:scale-95">
                    <Bell className="h-5 w-5 text-[var(--foreground)]" />
                    <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-blue-500 border-2 border-[var(--background)]"></span>
                </button>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-[var(--border)]/50 transition-colors active:scale-95"
                    aria-label="Toggle theme"
                >
                    {theme === "dark" ? (
                        <Sun className="h-5 w-5 text-yellow-500" />
                    ) : (
                        <Moon className="h-5 w-5 text-slate-700" />
                    )}
                </button>

                {/* Avatar Placeholder */}
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 ml-2 hidden sm:block shrink-0 ring-2 ring-white/20"></div>
            </div>
        </header>
    );
}
