import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm.jsx';
import RegisterForm from '../components/RegisterForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginRegister() {
  const [mode, setMode] = useState('login');
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const handleSuccess = (profile) => {
    login(profile);
    navigate('/gallery');
  };

  if (user) {
    return <p className="state-msg">You are already logged in as {user.firstName}.</p>;
  }

  return (
    <section className="auth-page">
      <div className="tabs">
        <button className={mode === 'login' ? 'tab active' : 'tab'} onClick={() => setMode('login')}>
          Login
        </button>
        <button className={mode === 'register' ? 'tab active' : 'tab'} onClick={() => setMode('register')}>
          Register
        </button>
      </div>
      {mode === 'login' ? (
        <LoginForm onSuccess={handleSuccess} />
      ) : (
        <RegisterForm onSuccess={handleSuccess} />
      )}
    </section>
  );
}
