import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

function Dashboard() {
  const { tasks } = useTasks();

  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;
  const completionPercentage =
    totalTasksCount === 0 ? 0 : Math.round((completedTasksCount / totalTasksCount) * 100);

  const recentTasks = tasks.slice(0, 5);

  let progressMessage = `${pendingTasksCount} pending ${
    pendingTasksCount === 1 ? 'task' : 'tasks'
  } remaining.`;
  if (totalTasksCount === 0) {
    progressMessage = 'Add your first task to start tracking your productivity.';
  } else if (completionPercentage === 100) {
    progressMessage = 'Great job! All tasks are completed.';
  }

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p className="page-subtitle">
        Live productivity overview of your completed tasks, pending tasks, and progress.
      </p>

      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All saved tasks"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="Finished tasks"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="Still to be completed"
        />
        <StatCard
          label="Completion Rate"
          value={`${completionPercentage}%`}
          helperText={`${completedTasksCount} of ${totalTasksCount} completed`}
        />
      </div>

      <section className="progress-card" aria-label="Task completion progress">
        <div className="progress-header">
          <h2>Overall Task Completion</h2>
          <span className="progress-percentage">{completionPercentage}%</span>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={completionPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall task completion percentage"
        >
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        <div className="progress-meta">
          <span>
            {completedTasksCount} completed &middot; {pendingTasksCount} pending
          </span>
          <span>{progressMessage}</span>
        </div>
      </section>

      <div className="quick-nav">
        <h2>Quick Navigation</h2>
        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-basic">
            View All Tasks
          </Link>
          <Link to="/add-task" className="btn-primary">
            Add New Task
          </Link>
          <Link to="/completed" className="btn-basic">
            View Completed Tasks
          </Link>
        </div>
      </div>

      <TaskList
        tasks={recentTasks}
        title="Recent Tasks"
        emptyMessage="You have no tasks yet. Create your first task to get started!"
        emptyActionLabel="Create Task"
        emptyActionTo="/add-task"
      />
    </div>
  );
}

export default Dashboard;
