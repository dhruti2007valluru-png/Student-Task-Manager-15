import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import AddTask from './pages/AddTask';
import TaskDetails from './pages/TaskDetails';
import CompletedTasks from './pages/CompletedTasks';
import About from './pages/About';

function AppRoutes() {
  const location = useLocation();

  return (
    <main key={location.pathname} className="main-content page-enter">
      <Routes location={location}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<AllTasks />} />
        <Route path="/add-task" element={<AddTask />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="/completed" element={<CompletedTasks />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <TaskProvider>
          <div className="app-shell">
            <Navbar />
            <AppRoutes />
          </div>
        </TaskProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
