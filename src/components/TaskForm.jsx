import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import { useTasks } from '../context/TaskContext';

function validateForm({ title, description, dueDate, notes }) {
  const errors = {};
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    errors.title = 'Task title is required.';
  } else if (trimmedTitle.length > 120) {
    errors.title = 'Task title must be 120 characters or fewer.';
  }

  if (description.trim().length > 1000) {
    errors.description = 'Description must be 1000 characters or fewer.';
  }

  if (!dueDate) {
    errors.dueDate = 'Due date is required.';
  } else {
    const parsedDate = new Date(dueDate);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.dueDate = 'Please enter a valid due date.';
    }
  }

  if (notes.trim().length > 1000) {
    errors.notes = 'Notes must be 1000 characters or fewer.';
  }

  return errors;
}

function TaskForm({ initialValues, submitLabel = 'Save Task', onSave }) {
  const navigate = useNavigate();
  const { addTask, editTask } = useTasks();

  const isEditing = Boolean(initialValues?.id);

  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [category, setCategory] = useState(initialValues?.category || TASK_CATEGORIES[0]);
  const [priority, setPriority] = useState(initialValues?.priority || 'Medium');
  const [notes, setNotes] = useState(initialValues?.notes || '');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setTitle(initialValues?.title || '');
    setDescription(initialValues?.description || '');
    setDueDate(initialValues?.dueDate || '');
    setCategory(initialValues?.category || TASK_CATEGORIES[0]);
    setPriority(initialValues?.priority || 'Medium');
    setNotes(initialValues?.notes || '');
    setErrors({});
    setFeedback('');
  }, [initialValues]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback('');

    const validationErrors = validateForm({ title, description, dueDate, notes });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const payload = { title, description, dueDate, category, priority, notes };

    if (isEditing) {
      const updatedTask = editTask(initialValues.id, payload);
      if (updatedTask) {
        if (onSave) {
          onSave(updatedTask);
        } else {
          setFeedback('Task updated successfully.');
        }
      } else {
        setFeedback('Unable to update task. It may have been deleted.');
      }
      return;
    }

    const createdTask = addTask(payload);
    if (createdTask) {
      if (onSave) {
        onSave(createdTask);
      } else {
        navigate('/tasks');
      }
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="task-title">Task Title *</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          placeholder="e.g., Algorithms Assignment 3"
          aria-invalid={Boolean(errors.title)}
          maxLength={120}
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          rows="3"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
          }}
          placeholder="Describe what needs to be done..."
          aria-invalid={Boolean(errors.description)}
          maxLength={1000}
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="task-due-date">Due Date *</label>
        <input
          id="task-due-date"
          type="date"
          value={dueDate}
          onChange={(e) => {
            setDueDate(e.target.value);
            if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: '' }));
          }}
          aria-invalid={Boolean(errors.dueDate)}
        />
        {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="task-category">Category</label>
        <select
          id="task-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {TASK_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          {TASK_PRIORITIES.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="task-notes">Optional Notes</label>
        <textarea
          id="task-notes"
          rows="3"
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            if (errors.notes) setErrors((prev) => ({ ...prev, notes: '' }));
          }}
          placeholder="Links, textbook chapters, reminders..."
          aria-invalid={Boolean(errors.notes)}
          maxLength={1000}
        />
        {errors.notes && <span className="field-error">{errors.notes}</span>}
      </div>

      <button type="submit" className="btn-primary">
        {submitLabel}
      </button>

      {feedback && <p className="feedback-notice">{feedback}</p>}
    </form>
  );
}

export default TaskForm;
