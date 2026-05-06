import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProductList from './components/Shop/ProductList';
import Cart from './components/Shop/Cart';
import Checkout from './components/Shop/Checkout';
import AdminDashboard from './components/Admin/AdminDashboard';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/shop" element={user?.role === 'customer' ? <ProductList /> : <Navigate to="/login" />} />
      <Route path="/cart" element={user?.role === 'customer' ? <Cart /> : <Navigate to="/login" />} />
      <Route path="/checkout" element={user?.role === 'customer' ? <Checkout /> : <Navigate to="/login" />} />
      <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/shop') : '/login'} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}