import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import instance from '../../utilities/axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await instance.post('/api/auth/login', formData);

      // Save token in localStorage (or cookies)
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('role', response.data.user.role);

      if (response.data.user.role !== 'wholeseller') {
        localStorage.clear();
        setMessage('You are not authorized to access this page.');
        return;
      }

      setMessage('Login successful!');

      setTimeout(() => {
        // redirect to dashboard or home
        navigate('/wholeseller-dashboard');
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center items-center h-screen bg-base-200'>
      <div className='w-full max-w-md p-8 shadow-lg bg-base-100 rounded-lg'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Login</h2>

        {message && (
          <div className='alert alert-info mb-4'>
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Email</span>
            </label>
            <input
              type='email'
              name='email'
              className='input input-bordered'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Password</span>
            </label>
            <input
              type='password'
              name='password'
              className='input input-bordered'
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type='submit'
            className='btn btn-primary w-full'
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
