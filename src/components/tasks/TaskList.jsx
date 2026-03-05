import { useTasks } from "../../context/TaskContext";
import { TaskCard } from "./TaskCard";
import { motion, AnimatePresence } from "framer-motion";
import { CheckSquare, ListTodo, SearchX } from "lucide-react";

export function TaskList({ onEditTask }) {
    const { tasks, searchQuery, filterStatus } = useTasks();

    if (tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center h-[50vh]">
                <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
                    {searchQuery ? (
                        <SearchX className="h-10 w-10 text-blue-500" />
                    ) : filterStatus === "completed" ? (
                        <CheckSquare className="h-10 w-10 text-blue-500" />
                    ) : (
                        <ListTodo className="h-10 w-10 text-blue-500" />
                    )}
                </div>

                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                    {searchQuery
                        ? "No matches found"
                        : filterStatus === "completed"
                            ? "No completed tasks yet"
                            : filterStatus === "pending"
                                ? "You're all caught up!"
                                : "No tasks found"}
                </h3>

                <p className="text-[var(--foreground)]/60 max-w-sm">
                    {searchQuery
                        ? `We couldn't find anything matching "${searchQuery}". Try a different keyword.`
                        : "Get started by creating a new task and stay organized."}
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} onEdit={onEditTask} />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
