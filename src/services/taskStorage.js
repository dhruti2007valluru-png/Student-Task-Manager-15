import { sampleTasks } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

function normalizeTask(task) {
  return {
    ...task,
    priority: task.priority || 'Medium',
  };
}

/**
 * Retrieve all tasks from LocalStorage.
 * Seeds LocalStorage with sampleTasks on first load or if stored data is invalid.
 */
export function getTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    saveTasks(sampleTasks);
    return [...sampleTasks];
  }

  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed.map(normalizeTask);
    }
  } catch (error) {
    console.error('Failed to parse tasks from localStorage:', error);
  }

  saveTasks(sampleTasks);
  return [...sampleTasks];
}

/**
 * Persist the full task list to LocalStorage.
 */
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Find a single task by ID from persisted tasks.
 */
export function getTaskById(taskId) {
  const tasks = getTasks();
  return tasks.find((task) => task.id === taskId) || null;
}

/**
 * Create a new task and persist it.
 */
export function createTask(taskInput) {
  const tasks = getTasks();
  const newTask = {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: taskInput.title.trim(),
    description: taskInput.description?.trim() || '',
    category: taskInput.category || 'Assignment',
    priority: taskInput.priority || 'Medium',
    dueDate: taskInput.dueDate,
    status: 'pending',
    notes: taskInput.notes?.trim() || '',
  };

  saveTasks([...tasks, newTask]);
  return newTask;
}

/**
 * Update an existing task by ID.
 */
export function updateTask(taskId, updates) {
  const tasks = getTasks();
  let updatedTask = null;

  const updatedTasks = tasks.map((task) => {
    if (task.id !== taskId) return task;
    updatedTask = {
      ...task,
      ...updates,
      id: task.id,
      title: updates.title !== undefined ? updates.title.trim() : task.title,
      description:
        updates.description !== undefined ? updates.description.trim() : task.description,
      notes: updates.notes !== undefined ? updates.notes.trim() : task.notes,
    };
    return updatedTask;
  });

  if (!updatedTask) return null;

  saveTasks(updatedTasks);
  return updatedTask;
}

/**
 * Delete a task by ID.
 */
export function deleteTask(taskId) {
  const tasks = getTasks();
  const updatedTasks = tasks.filter((task) => task.id !== taskId);

  if (updatedTasks.length === tasks.length) return false;

  saveTasks(updatedTasks);
  return true;
}

/**
 * Toggle task status between 'pending' and 'completed'.
 */
export function toggleTaskStatus(taskId) {
  const task = getTaskById(taskId);
  if (!task) return null;

  const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
  return updateTask(taskId, { status: nextStatus });
}
