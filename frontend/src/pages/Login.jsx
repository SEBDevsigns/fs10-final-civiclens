import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api.js';


export default function Login() {
  const location = useLocation();

  const [form, setForm] = useState({ email: location.state?.email || '', password: '' });
  const [error, setError] = useState('');


  const navigate = useNavigate();


  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await loginUser(form);
      navigate('/issues');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="login-page">
      <form className="card form" onSubmit={handleSubmit}>
        <h1>Login</h1>
        {error && <p className="error">{error}</p>}
        <label htmlFor='email'>Email<input name="email" id="email" type="email" value={form.email} onChange={handleChange} required /></label>
        <label htmlFor='password'>Password<div className='loginPass'></div><input name="password" id="password" type="password" value={form.password} onChange={handleChange} required />

        </label>
        <button type="submit">Login</button>
        <p>No account? <Link to="/register">Register</Link></p>
      </form>
    </main >
  );
}
