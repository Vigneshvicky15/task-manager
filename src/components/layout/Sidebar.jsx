import { LayoutDashboard, CheckSquare, Clock, Calendar, Settings, LogOut, X } from "lucide-react";
import { cn } from "../../utils/cn";
import { useTasks } from "../../context/TaskContext";

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: "Dashboard", id: "all" },
    { icon: Clock, label: "Pending", id: "pending" },
    { icon: CheckSquare, label: "Completed", id: "completed" },
];

export function Sidebar({ isOpen, setIsOpen }) {
    const { filterStatus, setFilterStatus, allTasksCount, completedTasksCount } = useTasks();

    const getTaskCount = (id) => {
        if (id === "all") return allTasksCount;
        if (id === "completed") return completedTasksCount;
        if (id === "pending") return allTasksCount - completedTasksCount;
        return 0;
    };

    return (
        <>
            {/* Mobile Sidebar Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Content */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 transform bg-[var(--card)] border-r border-[var(--border)] transition-transform duration-300 ease-in-out md:static md:translate-x-0",
                    isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
                )}
            >
                <div className="flex h-16 items-center justify-between px-6 border-b border-[var(--border)]">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <CheckSquare className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            TaskFlow
                        </span>
                    </div>
                    <button
                        className="md:hidden p-2 text-[var(--foreground)]/60 hover:text-[var(--foreground)]"
                        onClick={() => setIsOpen(false)}
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex flex-col h-[calc(100vh-4rem)] justify-between py-6 overflow-y-auto">
                    <nav className="space-y-1 px-3 flex-1">
                        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]/50 mb-4 mt-2">
                            Views
                        </p>
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = filterStatus === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setFilterStatus(item.id);
                                        setIsOpen(false);
                                    }}
                                    className={cn(
                                        "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                                        isActive
                                            ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                                            : "text-[var(--foreground)]/70 hover:bg-[var(--foreground)]/5 hover:text-[var(--foreground)]"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className={cn("h-5 w-5", isActive ? "text-blue-600 dark:text-blue-400" : "text-[var(--foreground)]/50 group-hover:text-[var(--foreground)]/70")} />
                                        {item.label}
                                    </div>
                                    <span className={cn(
                                        "py-0.5 px-2 rounded-full text-xs transition-colors",
                                        isActive ? "bg-blue-100 dark:bg-blue-500/20" : "bg-[var(--border)]/50 group-hover:bg-[var(--border)]"
                                    )}>
                                        {getTaskCount(item.id)}
                                    </span>
                                </button>
                            );
                        })}

                        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]/50 mt-8 mb-4">
                            Tags
                        </p>
                        <div className="px-3 space-y-2">
                            <div className="flex items-center gap-3 text-sm text-[var(--foreground)]/70 py-1.5 px-3 rounded-md hover:bg-[var(--foreground)]/5 cursor-pointer">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> High Priority
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[var(--foreground)]/70 py-1.5 px-3 rounded-md hover:bg-[var(--foreground)]/5 cursor-pointer">
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span> Medium Priority
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[var(--foreground)]/70 py-1.5 px-3 rounded-md hover:bg-[var(--foreground)]/5 cursor-pointer">
                                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Low Priority
                            </div>
                        </div>
                    </nav>

                    <div className="px-3 mt-auto">
                        <div className="h-px bg-[var(--border)] my-4 mx-3"></div>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[var(--foreground)]/70 hover:bg-[var(--foreground)]/5 hover:text-[var(--foreground)] rounded-xl transition-colors">
                            <Settings className="h-4 w-4" /> Settings
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors mt-1">
                            <LogOut className="h-4 w-4" /> Log out
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
