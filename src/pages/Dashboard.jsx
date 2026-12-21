import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

function Dashboard() {
  const { tasks } = useTasks();

  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;

  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p className="page-subtitle">
        Live overview of your student tasks, progress, and upcoming deadlines.
      </p>

      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All saved tasks"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="Still to be completed"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="Finished tasks"
        />
      </div>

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
