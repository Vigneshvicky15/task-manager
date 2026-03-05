import { LayoutDashboard, CheckSquare, PlusCircle, Search } from "lucide-react";
import { useTasks } from "../../context/TaskContext";
import { cn } from "../../utils/cn";

export function BottomNav() {
    const { filterStatus, setFilterStatus } = useTasks();

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--card)] border-t border-[var(--border)] flex items-center justify-around px-2 z-40 backdrop-blur-md bg-opacity-90 pb-safe">
            <button
                onClick={() => setFilterStatus("all")}
                className={cn(
                    "flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors",
                    filterStatus === "all" ? "text-blue-600 dark:text-blue-400" : "text-[var(--foreground)]/60"
                )}
            >
                <LayoutDashboard className="h-5 w-5" />
                <span className="text-[10px] font-medium">All</span>
            </button>

            <button
                onClick={() => setFilterStatus("pending")}
                className={cn(
                    "flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors",
                    filterStatus === "pending" ? "text-blue-600 dark:text-blue-400" : "text-[var(--foreground)]/60"
                )}
            >
                <CheckSquare className="h-5 w-5" />
                <span className="text-[10px] font-medium">Tasks</span>
            </button>

            {/* Floating Action Button style in the center */}
            <div className="relative -top-5">
                <button
                    className="flex items-center justify-center h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                    onClick={() => {
                        // Trigger add task modal, can fire a custom event or context update
                        window.dispatchEvent(new CustomEvent('open-add-task-modal'));
                    }}
                >
                    <PlusCircle className="h-7 w-7" />
                </button>
            </div>

            <button className="flex flex-col items-center justify-center w-16 h-full space-y-1 text-[var(--foreground)]/60 hover:text-[var(--foreground)] transition-colors">
                <Search className="h-5 w-5" />
                <span className="text-[10px] font-medium">Search</span>
            </button>

            <button
                onClick={() => setFilterStatus("completed")}
                className={cn(
                    "flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors",
                    filterStatus === "completed" ? "text-blue-600 dark:text-blue-400" : "text-[var(--foreground)]/60"
                )}
            >
                <div className="relative">
                    <CheckSquare className="h-5 w-5" />
                    <div className="absolute inset-0 bg-green-500/20 rounded-full scale-150 animate-pulse hidden"></div>
                </div>
                <span className="text-[10px] font-medium">Done</span>
            </button>
        </div>
    );
}
