# Student Task Manager (TaskFlow)

A client-side React web application built for the **RepoRevive 90-Minute Development Sprint**, now fully implemented with CRUD persistence, priority classification, productivity analytics, filtering, and a minimal light/dark pastel UI.

---

## 1. Project Overview

**Student Task Manager** helps students organize academic coursework, exam preparation, project milestones, and personal tasks in one centralized workspace.

All starter TODOs have been completed, and the app has been extended with:
- Full **`localStorage` CRUD persistence** with automatic initial seeding and backward-compatible normalization.
- **Shared React Context state** (`TaskContext` and `ThemeContext`) keeping all pages synchronized in real time.
- **Priority Classification** (`High`, `Medium`, `Low`) across task creation, editing, display badges, and filtering.
- **Productivity Dashboard** displaying live **Total**, **Completed**, **Pending**, and **Completion Rate (%)** with an animated progress bar.
- **Minimal pastel UI** with **Light & Dark mode**, smooth non-hover transitions (page entrance, edit panel reveal, progress bar width, and theme switching), and responsive layouts.

---

## 2. Problem Statement

Students frequently manage assignments, exam schedules, group projects, learning goals, and personal errands across disconnected platforms such as spreadsheets, chat messages, sticky notes, and calendars. Without a single centralized view, deadlines are easy to miss and task progress is difficult to track.

---

## 3. Project Objectives

- Provide a centralized, lightweight web interface to create, view, update, and delete student tasks.
- Persist task records and theme preference locally in the browser using `localStorage` without requiring a backend server.
- Enable quick visibility into total, pending, completed tasks, and overall completion percentage from a unified dashboard.
- Support organizing tasks by **category** and **priority**, and locating tasks via live search and combined filtering.
- Maintain a clean, modular React architecture suitable for parallel team collaboration.

---

## 4. Intended Users

- **College and university students** tracking coursework, lab reports, exams, and group projects.
- **Self-directed learners** organizing study plans, tutorials, and personal deadlines.

---

## 5. Technology Stack

- **React** (`^18.3.1`) – UI component library
- **Vite** (`^6.0.1`) – Fast development server and bundler
- **JavaScript (ES Modules)** – Application logic
- **CSS Custom Properties** – Light/dark theme tokens and responsive styling (`src/index.css`)
- **React Router** (`react-router-dom ^6.28.0`) – Client-side routing
- **Browser LocalStorage** – Client-side data and theme persistence
- **Lucide React** (`lucide-react ^0.468.0`) – Icon set

No external APIs or backend services are required.

---

## 6. Installation Instructions

1. Ensure **Node.js** (v18 or higher recommended) and **npm** are installed.
2. Clone or download this repository and navigate to the project root:
   ```bash
   cd Student-Task-Manager
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

---

## 7. Run Commands

- **Start development server:**
  ```bash
  npm run dev
  ```
- **Create production build:**
  ```bash
  npm run build
  ```
- **Preview production build locally:**
  ```bash
  npm run preview
  ```

---

## 8. Folder Structure

```text
Student-Task-Manager/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── Navbar.jsx        # Pill navigation bar with active route state and theme toggle
    │   ├── StatCard.jsx      # Reusable metric card for dashboard statistics
    │   ├── TaskCard.jsx      # Pastel task card with category icon, priority/status pills & actions
    │   ├── TaskForm.jsx      # Shared validated form for creating and editing tasks (incl. priority)
    │   └── TaskList.jsx      # Renders TaskCard items with configurable empty state
    ├── context/
    │   ├── TaskContext.jsx   # Shared task state synchronized with localStorage
    │   └── ThemeContext.jsx  # Light/dark theme state persisted in localStorage
    ├── data/
    │   └── sampleTasks.js    # 12 sample tasks, TASK_CATEGORIES, and TASK_PRIORITIES
    ├── pages/
    │   ├── Dashboard.jsx     # Hero productivity card, progress bar, 4 stat cards, recent tasks
    │   ├── AllTasks.jsx      # Full task list with live search, category & priority filters
    │   ├── AddTask.jsx       # Page wrapper for creating a new task
    │   ├── TaskDetails.jsx   # Pastel header banner, deadline/priority tiles, edit & delete actions
    │   ├── CompletedTasks.jsx# Live filtered list of completed tasks with empty state
    │   └── About.jsx         # Project overview and information
    ├── services/
    │   └── taskStorage.js    # Complete LocalStorage CRUD layer with safe JSON parsing
    ├── App.jsx               # Providers, route definitions & page-enter transition wrapper
    ├── main.jsx              # React root entry point
    └── index.css             # Minimal pastel light/dark theme tokens & responsive styles
```

---

## 9. Architecture Description

The application follows a clean, modular client-side React architecture:

1. **Context & State Layer (`src/context/TaskContext.jsx`, `src/context/ThemeContext.jsx`):**
   `ThemeProvider` manages `light`/`dark` mode via `data-theme` on `<html>` and persists it in `localStorage`. `TaskProvider` exposes live `tasks` and mutation helpers (`addTask`, `editTask`, `removeTask`, `toggleTask`) so every route updates immediately after any change.
2. **Routing & Pages (`src/App.jsx`, `src/pages/*`):**
   `BrowserRouter` maps URL paths to six top-level pages wrapped in an animated `.page-enter` container for smooth route transitions.
3. **UI Components (`src/components/*`):**
   Reusable components (`Navbar`, `StatCard`, `TaskList`, `TaskCard`, `TaskForm`) encapsulate consistent pastel styling, icon badges, inline validation, and empty states.
4. **Data & Storage (`src/data/sampleTasks.js`, `src/services/taskStorage.js`):**
   `sampleTasks.js` defines the default 12 tasks, `TASK_CATEGORIES`, and `TASK_PRIORITIES`. `taskStorage.js` handles all `localStorage` reads, seeding, normalization, and writes.

---

## 10. Page-Wise Explanation

| Page | Route | Implemented Functionality |
| --- | --- | --- |
| **Dashboard** | `/` | Lavender hero summary card with dark inner progress widget, live completion percentage, 4 stat cards (**Total**, **Completed**, **Pending**, **Completion**), and recent tasks preview. |
| **All Tasks** | `/tasks` | Displays all tasks with real-time case-insensitive search (title/description), **Category** filter, **Priority** filter (`High`, `Medium`, `Low`), **Clear Filters** button, and empty states. |
| **Add Task** | `/add-task` | Renders validated `TaskForm` (title, description, due date, category, priority, notes), persists to `localStorage`, and navigates to `/tasks`. |
| **Task Details** | `/tasks/:id` | Shows pastel header banner, **Deadline** and **Priority** info tiles, description, notes, status toggle, inline edit form (with reveal animation), and confirmed delete with redirect. |
| **Completed Tasks** | `/completed` | Displays live tasks with `status === 'completed'` and a dedicated empty state when none exist. |
| **About** | `/about` | Displays project overview and problem statement. |

---

## 11. Implemented Features & Updates

### Completed Core Features
1. **LocalStorage Persistence (`src/services/taskStorage.js`):**
   - Seeds `localStorage` with `sampleTasks` when empty or if stored JSON is corrupted.
   - Implements `getTasks`, `saveTasks`, `getTaskById`, `createTask`, `updateTask`, `deleteTask`, and `toggleTaskStatus`.
   - Normalizes existing tasks via `normalizeTask()` so older records without a `priority` default cleanly to `'Medium'`.
2. **Shared State Synchronization (`src/context/TaskContext.jsx`, `src/App.jsx`):**
   - Keeps Dashboard counts, All Tasks, Completed Tasks, and Task Details immediately synchronized on every mutation.
3. **Form Validation & CRUD (`src/components/TaskForm.jsx`, `src/pages/AddTask.jsx`, `src/pages/TaskDetails.jsx`):**
   - Inline validation for required `title` (max `120` chars), required valid `dueDate`, and max lengths (`1000` chars) for `description` and `notes`.
   - Full create, inline edit (with save callback), confirmed delete, and status toggle flows.
4. **Search, Category & Priority Filtering (`src/pages/AllTasks.jsx`):**
   - Real-time case-insensitive search across `title` and `description`, combined with `Category` and `Priority` dropdown filters and a **Clear Filters** reset button.
5. **Empty States (`src/components/TaskList.jsx`, `src/pages/AllTasks.jsx`, `src/pages/CompletedTasks.jsx`):**
   - Styled dashed empty-state card with contextual messaging and action link.

### Added Enhancements
6. **Priority Classification (`High`, `Medium`, `Low`):**
   - Added `TASK_PRIORITIES` in `sampleTasks.js` and priority values to all 12 sample tasks.
   - Added Priority selector in `TaskForm.jsx`, color-coded priority pill badges in `TaskCard.jsx` and `TaskDetails.jsx`, and Priority filter in `AllTasks.jsx`.
7. **Productivity Dashboard (`src/pages/Dashboard.jsx`):**
   - Displays live **Total**, **Completed**, **Pending**, and **Completion Rate (%)** cards.
   - Includes an accessible `role="progressbar"` completion indicator with dynamic status text.
8. **Minimal Pastel UI, Light/Dark Mode & Non-Hover Transitions (`src/context/ThemeContext.jsx`, `src/index.css`):**
   - Soft pastel aesthetic (lavender grid hero card, mint/lavender/periwinkle/amber task cards, pill badges, icon circles).
   - White (light) and dark mode toggle persisted in `localStorage` (`student_task_manager_theme`).
   - Smooth transitions on route changes (`page-enter`), edit panel reveal (`panel-enter`), progress bar width, and theme color switching — with **no hover transitions**.

---

## 12. Task Data Model

Each task object follows this schema:

```js
{
  id: 'task-1',              // string: unique task identifier
  title: 'Task Title',       // string: short summary of the task (required, max 120 chars)
  description: 'Details...', // string: task description (optional, max 1000 chars)
  category: 'Assignment',    // string: Assignment | Examination | Project | Personal | Learning
  priority: 'High',          // string: High | Medium | Low (defaults to 'Medium')
  dueDate: '2026-12-22',     // string: ISO date format (YYYY-MM-DD, required)
  status: 'pending',         // string: 'pending' | 'completed'
  notes: 'Optional notes'    // string: additional reminders or links (optional, max 1000 chars)
}
```

---

## 13. Task Creation Workflow

1. User navigates to **Add Task** (`/add-task`) from the navbar or dashboard `+ New Task` button.
2. User enters **Task Title**, **Description**, **Due Date**, **Category**, **Priority**, and **Optional Notes**.
3. On submit, `TaskForm` validates required fields and length limits.
4. If validation fails, inline error messages appear and submission stops.
5. If validation passes, `addTask()` persists the task via `createTask()` (unique `id`, `status: 'pending'`) and updates shared React state.
6. User is navigated to `/tasks` where the new task appears immediately.

---

## 14. Task Completion Workflow

1. User locates a task on **Dashboard**, **All Tasks**, or **Task Details**.
2. User clicks **Complete** / **Mark as Completed** (or **Mark Pending** to revert).
3. `toggleTask(taskId)` persists the updated status via `toggleTaskStatus()` and refreshes shared context state.
4. React state updates immediately across:
   - The task status pill (`Ongoing` / `Completed`) and card progress indicator.
   - **Completed Tasks** (`/completed`).
   - **Dashboard** (`/`) counts and completion percentage progress bar.

---

## 15. Functional Acceptance Criteria

- [x] App loads with the initial sample tasks seeded in `localStorage` if storage is empty.
- [x] Creating a task via `/add-task` validates input, persists to `localStorage`, and survives page refresh.
- [x] Editing a task on `/tasks/:id` updates its fields (including priority) in `localStorage` and survives page refresh.
- [x] Deleting a task (with confirmation) removes it from `localStorage` and updates the visible task list without errors.
- [x] Toggling completion status updates the task badge, `/completed` list, and dashboard statistics.
- [x] Priority (`High`, `Medium`, `Low`) can be assigned, edited, displayed, and filtered across the app.
- [x] Searching on `/tasks` filters tasks by title or description in real time.
- [x] Category and priority filters on `/tasks` combine cleanly with search and can be reset with **Clear Filters**.
- [x] Dashboard displays accurate counts for Total, Completed, Pending, and overall Completion Rate (%) with a live progress bar.
- [x] Empty states appear cleanly when search/filters yield no matches or when no completed tasks exist.
- [x] Minimal light and dark modes persist across refreshes with smooth non-hover transitions.
- [x] All six routes (`/`, `/tasks`, `/add-task`, `/tasks/:id`, `/completed`, `/about`) build cleanly with zero errors.

---

## 16. Testing Instructions

Perform manual verification as needed:

1. **Persistence Check:**
   - Add a new task on `/add-task`, refresh the browser (`F5`), and verify it remains on `/tasks`.
   - Clear `student_task_manager_tasks` in DevTools → Application → Local Storage and reload to re-seed sample tasks with priorities.
2. **Edit & Delete Check:**
   - Open a task on `/tasks/:id`, edit its title/priority/notes, save, and refresh to verify persistence.
   - Delete a task and confirm it disappears from `/tasks`, `/completed`, and Dashboard counts after refresh.
3. **Completion & Productivity Check:**
   - Toggle a pending task to completed; verify it appears under `/completed` and updates Dashboard counts and completion percentage bar.
4. **Search, Category & Priority Filter Check:**
   - Search keywords (e.g., `"Lab"`, `"SQL"`) and combine with category and priority filters.
   - Enter a non-matching query (e.g., `"zzzz"`) and verify the empty state message appears.
5. **Theme Toggle Check:**
   - Click the Sun/Moon button in the navbar to switch between light and dark modes, refresh, and verify the theme persists.
6. **Build Check:**
   - Run `npm run build` and confirm zero build errors.
