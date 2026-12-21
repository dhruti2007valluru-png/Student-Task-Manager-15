import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Edit, Flag, Tag, Trash2 } from 'lucide-react';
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
        <Link to="/tasks">&larr; Back to All Tasks</Link>
      </div>

      <div className="details-header">
        <h1>{task.title}</h1>
        <div className="task-badges">
          <span className={`priority-badge priority-${priority.toLowerCase()}`}>
            <Flag size={12} />
            {priority}
          </span>
          <span className={`status-badge ${isCompleted ? 'status-completed' : 'status-pending'}`}>
            {isCompleted ? <CheckCircle2 size={14} /> : <Clock size={14} />}
            {task.status}
          </span>
        </div>
      </div>

      <div className="details-box">
        <p>
          <strong>
            <Tag size={14} /> Category:
          </strong>{' '}
          {task.category}
        </p>
        <p>
          <strong>
            <Flag size={14} /> Priority:
          </strong>{' '}
          {priority}
        </p>
        <p>
          <strong>
            <Calendar size={14} /> Due Date:
          </strong>{' '}
          {task.dueDate}
        </p>
        <p>
          <strong>Description:</strong>
          <br />
          {task.description || 'No description provided.'}
        </p>
        <p>
          <strong>Notes:</strong>
          <br />
          {task.notes || 'No notes provided.'}
        </p>

        <div className="task-actions">
          <button type="button" onClick={handleToggleStatus} className="btn-basic">
            {isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="btn-basic"
          >
            <Edit size={14} /> {isEditing ? 'Cancel Edit' : 'Edit Task'}
          </button>
          <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
            <Trash2 size={14} /> Delete Task
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-section">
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
