import { createContext, useCallback, useContext, useState } from 'react';
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTaskStatus,
  updateTask,
} from '../services/taskStorage';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => getTasks());

  const refreshTasks = useCallback(() => {
    setTasks(getTasks());
  }, []);

  const addTask = useCallback((taskInput) => {
    const newTask = createTask(taskInput);
    setTasks(getTasks());
    return newTask;
  }, []);

  const editTask = useCallback((taskId, updates) => {
    const updatedTask = updateTask(taskId, updates);
    setTasks(getTasks());
    return updatedTask;
  }, []);

  const removeTask = useCallback((taskId) => {
    const removed = deleteTask(taskId);
    if (removed) {
      setTasks(getTasks());
    }
    return removed;
  }, []);

  const toggleTask = useCallback((taskId) => {
    const updatedTask = toggleTaskStatus(taskId);
    if (updatedTask) {
      setTasks(getTasks());
    }
    return updatedTask;
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        refreshTasks,
        addTask,
        editTask,
        removeTask,
        toggleTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
