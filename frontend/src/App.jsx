import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import CreateIssue from './pages/CreateIssue.jsx';
import EditIssue from './pages/EditIssue.jsx';
import IssueDetail from './pages/IssueDetail.jsx';
import IssueList from './pages/IssueList.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/RegisterForm.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/issues" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/issues" element={<IssueList />} />
        <Route path="/issues/:id" element={<IssueDetail />} />
        <Route path="/issues/new" element={<ProtectedRoute><CreateIssue /></ProtectedRoute>} />
        <Route path="/issues/:id/edit" element={<ProtectedRoute><EditIssue /></ProtectedRoute>} />
      </Routes>
    </>
  );
}
