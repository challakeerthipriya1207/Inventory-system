import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import NewOrder from './pages/NewOrder';
import Login from './pages/Login';

// --- THE SECURITY GUARD ---
// This component checks if a token exists. If not, it redirects to Login.
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes (Wrapped in the Guard) */}
        <Route path="/" element={
            <PrivateRoute>
                <Dashboard />
            </PrivateRoute>
        } />
        
        <Route path="/new-order" element={
            <PrivateRoute>
                <NewOrder />
            </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;