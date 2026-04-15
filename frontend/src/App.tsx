import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { useAuth } from './hooks/useAuth';

import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Potenciales } from './pages/Potenciales';
import { Ficha } from './pages/Ficha';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto bg-gray-100">{children}</main>
      </div>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {isAuthenticated ? (
        <>
          <Route path="/dashboard" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
          <Route path="/potenciales" element={<ProtectedLayout><Potenciales /></ProtectedLayout>} />
          <Route path="/potenciales/:id" element={<ProtectedLayout><Ficha /></ProtectedLayout>} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </>
      ) : (
        <>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      )}
    </Routes>
  );
}

function App() {
  const restoreSession = useAuthStore((state) => state.restoreSession);
  useEffect(() => restoreSession(), []);

  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;