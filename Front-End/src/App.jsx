import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Spinner from 'react-bootstrap/Spinner';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/theme.css';


const HomePage = lazy(() => import('./pages/HomePage'));
const MembersPage = lazy(() => import('./pages/MembersPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const CreateProjectPage = lazy(() => import('./pages/CreateProjectPage'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const ProfilePage = lazy(() => import('./pages/ProfilePage')); // ✅ ا
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects'));

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner animation="border" variant="primary" />;
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner animation="border" variant="primary" />;
  return user && user.role === 'admin' ? children : <Navigate to="/" />;
};

function App() {
  return (

    <Suspense fallback={<div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
          <Route path="projects/create" element={<PrivateRoute><CreateProjectPage /></PrivateRoute>} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="chat" element={<PrivateRoute><ChatPage /></PrivateRoute>} />
          <Route path="profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
        </Route>

        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="projects" element={<AdminProjects />} />
        </Route>
      </Routes>
    </Suspense>


  );
}

export default App;