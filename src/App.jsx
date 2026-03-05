import { useState, useEffect } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import { TaskList } from "./components/tasks/TaskList";
import { TaskForm } from "./components/tasks/TaskForm";
import { useTasks } from "./context/TaskContext";
import { PlusCircle, ListFilter } from "lucide-react";
import { motion } from "framer-motion";

function App() {
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const { allTasksCount, completedTasksCount, tasks } = useTasks();

  // Listen for custom event from BottomNav
  useEffect(() => {
    const handleOpenModal = () => handleCreateTask();
    window.addEventListener('open-add-task-modal', handleOpenModal);
    return () => window.removeEventListener('open-add-task-modal', handleOpenModal);
  }, []);

  const handleCreateTask = () => {
    setTaskToEdit(null);
    setIsTaskFormOpen(true);
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsTaskFormOpen(true);
  };

  const progressPercentage = allTasksCount > 0
    ? Math.round((completedTasksCount / allTasksCount) * 100)
    : 0;

  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Dashboard Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-2">
              Welcome back
            </h1>
            <p className="text-[var(--foreground)]/60 text-lg">
              You have <span className="font-semibold text-[var(--foreground)]">{allTasksCount - completedTasksCount}</span> tasks to complete.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--border)]/50 transition-colors text-sm font-medium text-[var(--foreground)]/80 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <ListFilter className="h-4 w-4" />
              Filter
            </button>
            <button
              onClick={handleCreateTask}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              <PlusCircle className="h-5 w-5" />
              New Task
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-xl">{allTasksCount}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]/60">Total Tasks</p>
              <div className="w-full bg-[var(--border)] h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full w-full"></div>
              </div>
            </div>
          </div>

          <div className="glass-card flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center">
              <span className="text-green-600 dark:text-green-400 font-bold text-xl">{completedTasksCount}</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-medium text-[var(--foreground)]/60">Completed</p>
                <span className="text-xs font-bold text-green-600 dark:text-green-400">{progressPercentage}%</span>
              </div>
              <div className="w-full bg-[var(--border)] h-1.5 rounded-full mt-1 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-green-500 h-full rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="glass-card flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center">
              <span className="text-orange-600 dark:text-orange-400 font-bold text-xl">
                {tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && !t.completed).length}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]/60">Overdue Tasks</p>
              <div className="w-full bg-[var(--border)] h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-orange-500 h-full rounded-full w-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              Recent Tasks
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--border)] text-[var(--foreground)]/60">
                {tasks.length}
              </span>
            </h2>
          </div>

          <TaskList onEditTask={handleEditTask} />
        </div>
      </motion.div>

      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        taskToEdit={taskToEdit}
      />
    </AppLayout>
  );
}

export default App;
