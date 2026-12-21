import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Flag,
  Tag,
  Trash2,
} from 'lucide-react';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../context/TaskContext';

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, toggleTask, removeTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const task = tasks.find((item) => item.id === id) || null;

  if (!task) {
    return (
      <div className="page-container">
        <h1>Task Not Found</h1>
        <p className="page-subtitle">No task found with ID: {id}</p>
        <Link to="/tasks" className="btn-primary">
          Return to All Tasks
        </Link>
      </div>
    );
  }

  const isCompleted = task.status === 'completed';
  const priority = task.priority || 'Medium';

  const handleToggleStatus = () => {
    toggleTask(task.id);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(`Are you sure you want to delete "${task.title}"?`);
    if (confirmed) {
      removeTask(task.id);
      navigate('/tasks');
    }
  };

  return (
    <div className="page-container">
      <div className="back-link-row">
        <Link to="/tasks" className="section-link">
          &larr; Back to All Tasks
        </Link>
      </div>

      <section className="details-hero">
        <div className="details-hero-top">
          <span className="card-icon-circle" aria-hidden="true">
            <Tag size={17} />
          </span>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="card-icon-btn"
            aria-label={isEditing ? 'Cancel edit' : 'Edit task'}
          >
            <Edit3 size={15} />
          </button>
        </div>

        <h1>{task.title}</h1>

        <div className="details-hero-meta">
          <span className={`status-pill ${isCompleted ? 'status-completed' : 'status-pending'}`}>
            {isCompleted ? <CheckCircle2 size={13} /> : <Clock size={13} />}
            {isCompleted ? 'Completed' : 'Ongoing'}
          </span>
          <span className="meta-pill">{task.category}</span>
        </div>
      </section>

      <div className="details-info-grid">
        <div className="info-tile">
          <span className="info-tile-label">Deadline</span>
          <Calendar size={22} className="info-tile-icon" />
          <span className="info-tile-value">{task.dueDate}</span>
        </div>
        <div className="info-tile">
          <span className="info-tile-label">Priority</span>
          <Flag size={22} className="info-tile-icon" />
          <span className={`priority-badge priority-${priority.toLowerCase()}`}>
            {priority}
          </span>
        </div>
      </div>

      <div className="details-box">
        <div className="details-field">
          <strong>Description</strong>
          <p>{task.description || 'No description provided.'}</p>
        </div>
        <div className="details-field">
          <strong>Notes</strong>
          <p>{task.notes || 'No notes provided.'}</p>
        </div>

        <div className="task-actions">
          <button type="button" onClick={handleToggleStatus} className="btn-primary">
            {isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="btn-basic"
          >
            <Edit3 size={14} /> {isEditing ? 'Cancel Edit' : 'Edit Task'}
          </button>
          <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
            <Trash2 size={14} /> Delete Task
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-section panel-enter">
          <h2>Edit Task</h2>
          <TaskForm
            initialValues={task}
            submitLabel="Update Task"
            onSave={() => setIsEditing(false)}
          />
        </div>
      )}
    </div>
  );
}

export default TaskDetails;
