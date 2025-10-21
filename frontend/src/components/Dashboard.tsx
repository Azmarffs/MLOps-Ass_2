import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <h1>Welcome to Dashboard</h1>
      <div className="auth-container">
        <h2>Hello, {user?.name}!</h2>
        <p>Email: {user?.email}</p>
        <p>You are successfully logged in!</p>
        <button onClick={logout} className="btn btn-secondary">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
