import { useState, useEffect } from "react";
import { X, Calendar as CalendarIcon, Flag } from "lucide-react";
import { useTasks } from "../../context/TaskContext";
import { cn } from "../../utils/cn";
import { motion, AnimatePresence } from "framer-motion";

export function TaskForm({ isOpen, onClose, taskToEdit = null }) {
    const { addTask, updateTask } = useTasks();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [dueDate, setDueDate] = useState("");

    // Initialize form when opened or editing task changes
    useEffect(() => {
        if (isOpen) {
            if (taskToEdit) {
                setTitle(taskToEdit.title);
                setDescription(taskToEdit.description || "");
                setPriority(taskToEdit.priority || "medium");
                setDueDate(taskToEdit.dueDate || "");
            } else {
                setTitle("");
                setDescription("");
                setPriority("medium");
                setDueDate("");
            }
        }
    }, [isOpen, taskToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            priority,
            dueDate,
        };

        if (taskToEdit) {
            updateTask(taskToEdit.id, taskData);
        } else {
            addTask(taskData);
        }
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="w-full max-w-lg bg-[var(--card)] border border-[var(--border)] shadow-2xl rounded-2xl overflow-hidden pointer-events-auto"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
                                <h2 className="text-xl font-semibold text-[var(--foreground)]">
                                    {taskToEdit ? "Edit Task" : "Create New Task"}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-1 rounded-full text-[var(--foreground)]/50 hover:bg-[var(--border)] hover:text-[var(--foreground)] transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-5 space-y-5">
                                <div className="space-y-1">
                                    <label htmlFor="title" className="text-sm font-medium text-[var(--foreground)]/80">
                                        Task Title *
                                    </label>
                                    <input
                                        id="title"
                                        type="text"
                                        required
                                        autoFocus
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-transparent outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium placeholder:font-normal placeholder:text-[var(--foreground)]/40"
                                        placeholder="E.g., Design the new landing page"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="description" className="text-sm font-medium text-[var(--foreground)]/80">
                                        Description <span className="text-[var(--foreground)]/40 font-normal">(Optional)</span>
                                    </label>
                                    <textarea
                                        id="description"
                                        rows="3"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-transparent outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm resize-none placeholder:text-[var(--foreground)]/40"
                                        placeholder="Add any extra details here..."
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-[var(--foreground)]/80 flex items-center gap-1.5">
                                            <Flag className="h-4 w-4 text-[var(--foreground)]/50" />
                                            Priority
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={priority}
                                                onChange={(e) => setPriority(e.target.value)}
                                                className="w-full appearance-none px-4 py-2.5 rounded-xl border border-[var(--border)] bg-transparent outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm cursor-pointer"
                                            >
                                                <option value="low">Low Priority</option>
                                                <option value="medium">Medium Priority</option>
                                                <option value="high">High Priority</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                                <div className={cn(
                                                    "h-2.5 w-2.5 rounded-full",
                                                    priority === "high" && "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]",
                                                    priority === "medium" && "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]",
                                                    priority === "low" && "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                                )} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-[var(--foreground)]/80 flex items-center gap-1.5">
                                            <CalendarIcon className="h-4 w-4 text-[var(--foreground)]/50" />
                                            Due Date
                                        </label>
                                        <input
                                            type="date"
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="w-full px-4 py-2.5 flex-1 rounded-xl border border-[var(--border)] bg-transparent outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm min-h-[44px]"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex items-center justify-end gap-3 border-t border-[var(--border)] mt-6">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="px-5 py-2.5 rounded-xl font-medium text-[var(--foreground)] hover:bg-[var(--border)]/50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={!title.trim()}
                                        className="px-6 py-2.5 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:pointer-events-none"
                                    >
                                        {taskToEdit ? "Save Changes" : "Create Task"}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
