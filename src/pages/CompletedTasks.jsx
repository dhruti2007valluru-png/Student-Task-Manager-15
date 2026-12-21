import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

function CompletedTasks() {
  const { tasks } = useTasks();
  const completedTasks = tasks.filter((task) => task.status === 'completed');

  return (
    <div className="page-container">
      <h1>Completed Tasks</h1>
      <p className="page-subtitle">Tasks currently marked as completed.</p>

      <TaskList
        tasks={completedTasks}
        emptyMessage="No completed tasks yet. Mark a task as completed to see it here."
        emptyActionLabel="View All Tasks"
        emptyActionTo="/tasks"
      />
    </div>
  );
}

export default CompletedTasks;
