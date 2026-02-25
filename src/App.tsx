import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from './store';
import LoginPage from './pages/LoginPage';
import ProductsPage from './pages/ProductsPage';

function App() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/products" /> : <LoginPage />} 
      />
      <Route 
        path="/products" 
        element={isAuthenticated ? <ProductsPage /> : <Navigate to="/login" />} 
      />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;