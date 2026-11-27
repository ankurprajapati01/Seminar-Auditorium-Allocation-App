import React, { useEffect, useState } from 'react';
import {
  DEMO_ACCOUNTS,
  ROLES,
  ROLE_OPTIONS,
  authenticateUser,
  clearSession,
  getStoredSession,
  saveSession,
} from '../data/authData';
import './Login.css';

/**
 * Basic role-based Login page using React state and localStorage.
 * Complete role-based routing/dashboards will be wired in the next stage.
 */
function Login({ onLoginSuccess }) {
  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const existingSession = getStoredSession();
    if (existingSession) {
      setCurrentUser(existingSession);
      setSelectedRole(existingSession.role);
    }
  }, []);

  const activeRoleInfo = ROLE_OPTIONS.find(
    (option) => option.role === selectedRole
  );

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setError('');
  };

  const handleFillDemoCredentials = () => {
    const demoAccount = DEMO_ACCOUNTS.find(
      (account) => account.role === selectedRole
    );
    if (!demoAccount) return;

    setUsername(demoAccount.username);
    setPassword(demoAccount.password);
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const result = authenticateUser(username, password, selectedRole);
    if (!result.success) {
      setError(result.message);
      return;
    }

    saveSession(result.user);
    setCurrentUser(result.user);
    setPassword('');

    if (typeof onLoginSuccess === 'function') {
      onLoginSuccess(result.user);
    }
  };

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
    setUsername('');
    setPassword('');
    setError('');
  };

  if (currentUser) {
    return (
      <div className="login-page">
        <div className="login-card session-card">
          <div className="login-header">
            <span className="role-badge">{currentUser.role}</span>
            <h1>Signed In</h1>
            <p>
              Logged in as <strong>{currentUser.name}</strong> (
              <code>{currentUser.username}</code>).
            </p>
          </div>

          <div className="session-details">
            <p>
              Demo session is active in React state and{' '}
              <code>localStorage</code>.
            </p>
            <p className="session-note">
              Role-specific dashboard routing will be connected in the next
              development stage.
            </p>
          </div>

          <button
            type="button"
            className="login-button logout-button"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <p className="app-tag">Seminar &amp; Auditorium Allocation</p>
          <h1>Role-Based Demo Login</h1>
          <p className="subtitle">
            Select your access role and sign in with demo credentials.
          </p>
        </div>

        <div
          className="role-tabs"
          role="tablist"
          aria-label="Select login role"
        >
          {ROLE_OPTIONS.map((option) => (
            <button
              key={option.role}
              type="button"
              role="tab"
              aria-selected={selectedRole === option.role}
              className={`role-tab ${
                selectedRole === option.role ? 'active' : ''
              }`}
              onClick={() => handleRoleChange(option.role)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {activeRoleInfo && (
          <p className="role-description">{activeRoleInfo.description}</p>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="login-button">
            Sign In as {selectedRole}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
