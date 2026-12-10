import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [roleTab, setRoleTab] = useState('student');
  const [studentMode, setStudentMode] = useState('login'); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const switchRoleTab = (nextRole) => {
    setRoleTab(nextRole);
    setStudentMode('login');
    setError('');
    setInfo('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    // Future backend integration: replace with POST /api/auth/login or /api/auth/register
    // Role must always come from the verified backend user record, never just the UI tab.
    if (roleTab === 'student' && studentMode === 'register') {
      if (!fullName.trim() || !studentId.trim()) {
        setError('Please enter your full name and Student ID.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      onLogin({
        name: fullName.trim(),
        email: cleanEmail,
        studentId: studentId.trim(),
        role: 'student'
      });
      navigate('/');
      return;
    }

    if (roleTab === 'admin') {
      // Sample admin check for prototype mode (real role check will be enforced by backend JWT)
      if (cleanEmail !== 'admin@college.edu' || password !== 'admin123') {
        setError('Invalid administrator credentials. (Demo: admin@college.edu / admin123)');
        return;
      }

      onLogin({
        name: 'Campus Admin',
        email: cleanEmail,
        role: 'admin'
      });
      navigate('/admin');
      return;
    }

    // Student login (sample prototype account or any registered student email except admin)
    if (cleanEmail === 'admin@college.edu') {
      setError('Please use the Admin Login tab for administrator accounts.');
      return;
    }

    const displayName =
      cleanEmail === 'student@college.edu'
        ? 'Rohan Mehta'
        : cleanEmail.split('@')[0].replace(/[._]/g, ' ');

    onLogin({
      name: displayName,
      email: cleanEmail,
      role: 'student'
    });
    navigate('/');
  };

  return (
    <main className="main-content">
      <div className="page-wrap login-container">
        <div className="simple-box">
          <h1 className="page-title" style={{ fontSize: 24 }}>
            Sign in to FindIt
          </h1>
          <p className="page-subtitle" style={{ marginBottom: 18 }}>
            Select your account type to continue.
          </p>

          <div className="tab-row" role="tablist" aria-label="Login type">
            <button
              type="button"
              role="tab"
              aria-selected={roleTab === 'student'}
              className={roleTab === 'student' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => switchRoleTab('student')}
            >
              Student Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={roleTab === 'admin'}
              className={roleTab === 'admin' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => switchRoleTab('admin')}
            >
              Admin Login
            </button>
          </div>

          {error && <div className="alert-box alert-error">{error}</div>}
          {info && <div className="alert-box alert-success">{info}</div>}

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            {roleTab === 'student' && studentMode === 'register' && (
              <>
                <div className="form-field">
                  <label htmlFor="reg-name">Full Name</label>
                  <input
                    id="reg-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="reg-sid">Student ID</label>
                  <input
                    id="reg-sid"
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g. 2026CS042"
                  />
                </div>
              </>
            )}

            <div className="form-field">
              <label htmlFor="login-email">
                {roleTab === 'admin' ? 'Admin Email' : 'College Email'}
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={roleTab === 'admin' ? 'admin@college.edu' : 'student@college.edu'}
              />
            </div>

            <div className="form-field">
              <label htmlFor="login-password">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 0,
                    cursor: 'pointer',
                    color: '#666B67'
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {roleTab === 'student' && studentMode === 'register' && (
              <div className="form-field">
                <label htmlFor="reg-confirm">Confirm Password</label>
                <input
                  id="reg-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                />
              </div>
            )}

            <button type="submit" className="btn-simple btn-forest" style={{ width: '100%' }}>
              {roleTab === 'admin'
                ? 'Admin Login'
                : studentMode === 'register'
                ? 'Register Student Account'
                : 'Student Login'}
            </button>
          </form>

          {roleTab === 'student' && (
            <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13.5 }}>
              {studentMode === 'login' ? (
                <>
                  New student?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setStudentMode('register');
                      setError('');
                    }}
                    style={{
                      background: 'none',
                      border: 0,
                      color: 'var(--forest)',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Register here
                  </button>
                </>
              ) : (
                <>
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setStudentMode('login');
                      setError('');
                    }}
                    style={{
                      background: 'none',
                      border: 0,
                      color: 'var(--forest)',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Back to Student Login
                  </button>
                </>
              )}
            </div>
          )}

          <div className="demo-hint">
            <strong>Prototype Demo Credentials</strong> (until backend auth is connected):
            <br />
            Student: <code>student@college.edu</code> / <code>student123</code>
            <br />
            Admin: <code>admin@college.edu</code> / <code>admin123</code>
          </div>
        </div>
      </div>
    </main>
  );
}
