import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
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
    progressMessage = 'Add your first task to start tracking progress.';
  } else if (completionPercentage === 100) {
    progressMessage = 'All tasks are completed.';
  }

  return (
    <div className="page-container">
      <section className="hero-card" aria-label="Productivity summary">
        <div className="hero-header">
          <div>
            <p className="hero-eyebrow">Productivity Overview</p>
            <h1 className="hero-title">Mastering your student tasks</h1>
          </div>
          <Link to="/add-task" className="btn-hero">
            + New Task
          </Link>
        </div>

        <div className="hero-widget">
          <div className="hero-widget-top">
            <div>
              <div className="hero-metric">{completionPercentage}%</div>
              <div className="hero-metric-sub">{progressMessage}</div>
            </div>
            <span className="hero-icon-badge" aria-hidden="true">
              <Clock size={22} />
            </span>
          </div>

          <div
            className="progress-track progress-track-dark"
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

          <div className="hero-widget-meta">
            <span>{completedTasksCount} completed</span>
            <span>{pendingTasksCount} pending</span>
          </div>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All saved"
        />
        <StatCard
          label="Completed"
          value={completedTasksCount}
          helperText="Finished"
        />
        <StatCard
          label="Pending"
          value={pendingTasksCount}
          helperText="In progress"
        />
        <StatCard
          label="Completion"
          value={`${completionPercentage}%`}
          helperText={`${completedTasksCount} of ${totalTasksCount}`}
        />
      </div>

      <div className="section-heading-row">
        <h2>Your tasks</h2>
        <Link to="/tasks" className="section-link">
          See All
        </Link>
      </div>

      <TaskList
        tasks={recentTasks}
        emptyMessage="You have no tasks yet. Create your first task to get started."
        emptyActionLabel="Create Task"
        emptyActionTo="/add-task"
      />
    </div>
  );
}

export default Dashboard;
