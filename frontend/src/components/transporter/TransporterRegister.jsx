import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router';
import instance from '../../utilities/axios';

const TransporterRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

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
      const response = await instance.post('/api/auth/register', {
        ...formData,
        role: 'transporter',
      });

      setMessage('Registration successful!');
      setFormData({ name: '', email: '', password: '' });
      setTimeout(() => {
        navigate('/transporter/login');
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center items-center h-screen bg-base-200'>
      <div className=' w-full max-w-md p-8 shadow-xl bg-base-100 rounded-lg'>
        <h2 className='text-2xl font-bold mb-6 text-center'>
          Transporter Register
        </h2>

        {message && (
          <div className='alert alert-info mb-4'>
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Name</span>
            </label>
            <input
              type='text'
              name='name'
              className='input input-bordered'
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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
            <p>Already have an account?</p>
            <Link to='/transporter/login' className='text-primary'>
              Login
            </Link>
          </div>

          <button
            type='submit'
            className='btn btn-primary w-full'
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransporterRegister;
