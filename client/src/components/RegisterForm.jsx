import { useState } from 'react';
import { apiFetch } from '../api.js';

const empty = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirm: '',
  location: '',
  occupation: '',
  description: '',
};

export default function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { confirm, ...payload } = form;
      await apiFetch('/api/auth/register', { method: 'POST', body: payload });
      // Log the new user in right away
      const profile = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: { email: form.email, password: form.password },
      });
      onSuccess(profile);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <div className="row">
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </label>
        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </label>
      </div>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </label>
      <div className="row">
        <label>
          Password (min 6)
          <input name="password" type="password" minLength={6} value={form.password} onChange={handleChange} required />
        </label>
        <label>
          Confirm password
          <input name="confirm" type="password" value={form.confirm} onChange={handleChange} required />
        </label>
      </div>
      <div className="row">
        <label>
          Location (optional)
          <input name="location" value={form.location} onChange={handleChange} />
        </label>
        <label>
          Occupation (optional)
          <input name="occupation" value={form.occupation} onChange={handleChange} />
        </label>
      </div>
      <label>
        About you (optional)
        <textarea name="description" rows={3} value={form.description} onChange={handleChange} />
      </label>
      {error && <p className="error-msg">{error}</p>}
      <button className="btn" type="submit" disabled={loading}>
        {loading ? 'Creating account...' : 'Register'}
      </button>
    </form>
  );
}
