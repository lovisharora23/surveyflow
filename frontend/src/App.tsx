import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import PublicForm from './pages/PublicForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/surveys/:id/analytics" element={<Analytics />} />
        <Route path="/s/:id" element={<PublicForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
