import { Check, Edit2, Trash2, Clock, Calendar, AlertCircle } from "lucide-react";
import { useTasks } from "../../context/TaskContext";
import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

export function TaskCard({ task, onEdit }) {
    const { toggleTaskCompletion, deleteTask } = useTasks();

    const priorityConfig = {
        high: { color: "bg-red-500", text: "text-red-700 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", label: "High" },
        medium: { color: "bg-yellow-500", text: "text-yellow-700 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10", label: "Medium" },
        low: { color: "bg-blue-500", text: "text-blue-700 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", label: "Low" },
    };

    const pConfig = priorityConfig[task.priority || "medium"];

    // Format date if exists
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && !task.completed;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.2 } }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={cn(
                "group relative flex flex-col p-5 bg-[var(--card)] rounded-2xl border transition-all duration-300",
                task.completed
                    ? "border-[var(--border)] opacity-60"
                    : "border-[var(--border)] shadow-sm hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-900/50"
            )}
        >
            <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={cn(
                        "flex-shrink-0 mt-1 flex items-center justify-center h-6 w-6 rounded-md border-2 transition-all duration-300",
                        task.completed
                            ? "bg-blue-500 border-blue-500"
                            : "border-[var(--border)] hover:border-blue-400"
                    )}
                >
                    {task.completed && <Check className="h-4 w-4 text-white" strokeWidth={3} />}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className={cn(
                            "text-lg font-semibold truncate transition-colors",
                            task.completed ? "line-through text-[var(--foreground)]/50" : "text-[var(--foreground)]"
                        )}>
                            {task.title}
                        </h3>

                        {/* Priority Badge */}
                        <span className={cn(
                            "flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                            pConfig.bg, pConfig.text
                        )}>
                            <span className={cn("w-1.5 h-1.5 rounded-full", pConfig.color)}></span>
                            {pConfig.label}
                        </span>
                    </div>

                    {task.description && (
                        <p className={cn(
                            "mt-2 text-sm line-clamp-2",
                            task.completed ? "text-[var(--foreground)]/40" : "text-[var(--foreground)]/70"
                        )}>
                            {task.description}
                        </p>
                    )}

                    {/* Footer Items */}
                    <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-4">
                        {task.dueDate && (
                            <div className={cn(
                                "flex items-center gap-1.5 text-xs font-medium",
                                isOverdue ? "text-red-500" : "text-[var(--foreground)]/50"
                            )}>
                                {isOverdue ? <AlertCircle className="h-3.5 w-3.5" /> : <Calendar className="h-3.5 w-3.5" />}
                                <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                {isOverdue && <span className="ml-1 text-[10px] uppercase bg-red-100 dark:bg-red-500/20 px-1.5 py-0.5 rounded text-red-600 dark:text-red-400">Overdue</span>}
                            </div>
                        )}

                        <div className="flex items-center gap-1.5 text-xs text-[var(--foreground)]/40 ml-auto">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Created {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons Overlay (Desktop only, visible on hover) */}
            <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => onEdit(task)}
                    className="p-2 backdrop-blur-md bg-white/50 dark:bg-slate-800/50 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors shadow-sm"
                    aria-label="Edit task"
                >
                    <Edit2 className="h-4 w-4" />
                </button>
                <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 backdrop-blur-md bg-white/50 dark:bg-slate-800/50 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/40 transition-colors shadow-sm"
                    aria-label="Delete task"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>

            {/* Mobile visible action buttons below description */}
            <div className="md:hidden pt-4 mt-4 border-t border-[var(--border)]/50 flex items-center justify-end gap-3">
                <button
                    onClick={() => onEdit(task)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10"
                >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                    onClick={() => deleteTask(task.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10"
                >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
            </div>

        </motion.div>
    );
}
