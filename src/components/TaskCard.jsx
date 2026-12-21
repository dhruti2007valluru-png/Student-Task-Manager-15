import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Tag, Trash2 } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

function TaskCard({ task }) {
  const { toggleTask, removeTask } = useTasks();
  const isCompleted = task.status === 'completed';

  const handleToggleStatus = () => {
    toggleTask(task.id);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(`Are you sure you want to delete "${task.title}"?`);
    if (confirmed) {
      removeTask(task.id);
    }
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">
          <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        </h3>
        <span className={`status-badge ${isCompleted ? 'status-completed' : 'status-pending'}`}>
          {isCompleted ? <CheckCircle2 size={14} /> : <Clock size={14} />}
          {task.status}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span>
          <Tag size={14} /> {task.category}
        </span>
        <span>
          <Calendar size={14} /> Due: {task.dueDate}
        </span>
      </div>

      <div className="task-actions">
        <Link to={`/tasks/${task.id}`} className="btn-link">
          View Details
        </Link>
        <button type="button" onClick={handleToggleStatus} className="btn-basic">
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
