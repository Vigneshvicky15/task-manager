import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { v4 as uuidv4 } from "uuid";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useLocalStorage("tasks", []);

    // Search and filter states
    const [searchQuery, setSearchQuery] = useLocalStorage("searchQuery", "");
    const [filterStatus, setFilterStatus] = useLocalStorage("filterStatus", "all"); // all, pending, completed
    const [filterPriority, setFilterPriority] = useLocalStorage("filterPriority", "all"); // all, low, medium, high

    const addTask = (taskData) => {
        const newTask = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            completed: false,
            ...taskData,
        };
        setTasks((prev) => [newTask, ...prev]);
    };

    const updateTask = (id, updatedData) => {
        setTasks((prev) =>
            prev.map((task) => (task.id === id ? { ...task, ...updatedData } : task))
        );
    };

    const deleteTask = (id) => {
        setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, isDeleting: true } : task)));

        // Allow animation to complete before removing
        setTimeout(() => {
            setTasks((prev) => prev.filter((task) => task.id !== id));
        }, 300); // Wait for the exit animation duration usually 300ms
    };

    const toggleTaskCompletion = (id) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    // Derived state: filtered tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            // Don't show tasks that are being deleted
            if (task.isDeleting) return false;

            const matchesSearch = task.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
                task.description?.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesStatus =
                filterStatus === "all" ||
                (filterStatus === "completed" && task.completed) ||
                (filterStatus === "pending" && !task.completed);

            const matchesPriority =
                filterPriority === "all" || task.priority === filterPriority;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [tasks, searchQuery, filterStatus, filterPriority]);

    const value = {
        tasks: filteredTasks,
        allTasksCount: tasks.length,
        completedTasksCount: tasks.filter(t => t.completed).length,
        searchQuery,
        setSearchQuery,
        filterStatus,
        setFilterStatus,
        filterPriority,
        setFilterPriority,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error("useTasks must be used within a TaskProvider");
    }
    return context;
}
