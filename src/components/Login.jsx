import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { supabaseUrl, supabaseAnonKey } from '../supabase';

const Login = ({ openSignUp, setIsModelOpen }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `${supabaseUrl}/auth/v1/token?grant_type=password`,
        { email, password },
        {
          headers: {
            apikey: supabaseAnonKey,
            'Content-Type': 'application/json',
          },
        }
      );

      alert('Login successful!');
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('access_token', data.access_token);
      window.dispatchEvent(new Event('login-status-change'));

      setEmail('');
      setPassword('');
      setIsModelOpen(false);
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.error_description || 'Login failed');
    }
  };

  return (
    <div>
      
      <h2 className='text-2xl font-bold  mb-4 text-center text-green-800'>Login</h2>

      <form onSubmit={handleLogin} autoComplete="off">
        <div className='mb-4'>
          <label className='block text-gray-700'>Email</label>
          <input
            type='email'
            className='w-full px-3 py-2 border'
            placeholder='Enter Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="off"
          />
        </div>
        <div className='mb-4'>
          <label className='block text-gray-700'>Password</label>
          <input
            type='password'
            className='w-full px-3 py-2 border'
            placeholder='Enter Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>
        <div className='mb-4 flex items-center justify-between'>
          <label className='inline-flex items-center'>
            {/* <input type='checkbox' className='form-checkbox' /> */}
            {/* <span className='ml-2 text-gray-700'>Remember me</span> */}
          </label>
          {/* <a href='#' className='text-green-700'>Forgot Password?</a> */}
        </div>
        <div className='mb-4'>
          <button type='submit' className='w-full bg-green-600 text-white py-2'>
            Login
          </button>
        </div>
      </form>
      <div className='text-center'>
        <span className='text-gray-700'>Don't have an account?</span>
        <button className='text-green-800' onClick={openSignUp}>
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Login;





