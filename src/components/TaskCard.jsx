import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Flag,
  FolderKanban,
  GraduationCap,
  Tag,
  Trash2,
  User,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';

function getCategoryStyle(category) {
  switch (category) {
    case 'Assignment':
      return { tone: 'tone-mint', Icon: BookOpen };
    case 'Examination':
      return { tone: 'tone-lavender', Icon: GraduationCap };
    case 'Project':
      return { tone: 'tone-periwinkle', Icon: FolderKanban };
    case 'Personal':
      return { tone: 'tone-amber', Icon: User };
    default:
      return { tone: 'tone-mint', Icon: Tag };
  }
}

function TaskCard({ task }) {
  const { toggleTask, removeTask } = useTasks();
  const isCompleted = task.status === 'completed';
  const priority = task.priority || 'Medium';
  const { tone, Icon } = getCategoryStyle(task.category);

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
    <article className={`task-card ${tone}`}>
      <div className="task-card-header">
        <div className="task-card-title-group">
          <span className="card-icon-circle" aria-hidden="true">
            <Icon size={16} />
          </span>
          <h3 className="task-title">
            <Link to={`/tasks/${task.id}`}>{task.title}</Link>
          </h3>
        </div>
        <Link
          to={`/tasks/${task.id}`}
          className="card-icon-btn"
          aria-label={`View or edit ${task.title}`}
        >
          <Edit3 size={15} />
        </Link>
      </div>

      <div className="task-badges">
        <span className={`status-pill ${isCompleted ? 'status-completed' : 'status-pending'}`}>
          {isCompleted ? <CheckCircle2 size={13} /> : <Clock size={13} />}
          {isCompleted ? 'Completed' : 'Ongoing'}
        </span>
        <span className={`priority-badge priority-${priority.toLowerCase()}`}>
          <Flag size={12} />
          {priority}
        </span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-card-progress" aria-hidden="true">
        <div
          className="task-card-progress-fill"
          style={{ width: isCompleted ? '100%' : '45%' }}
        />
      </div>

      <div className="task-card-footer">
        <div className="task-meta">
          <span className="meta-pill">
            <Tag size={12} /> {task.category}
          </span>
          <span className="meta-pill">
            <Calendar size={12} /> {task.dueDate}
          </span>
        </div>

        <div className="task-actions">
          <button type="button" onClick={handleToggleStatus} className="btn-basic btn-sm">
            {isCompleted ? 'Mark Pending' : 'Complete'}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="btn-basic btn-danger btn-sm"
            aria-label={`Delete ${task.title}`}
          >
            <Trash2 size={13} /> Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
