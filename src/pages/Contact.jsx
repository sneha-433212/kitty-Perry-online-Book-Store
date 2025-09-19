import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess('');
    } else {
      setErrors({});
      setSuccess('Thank you for contacting us!');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 py-10 px-4 md:px-16 lg:px-24'>
      <div className='bg-white shadow-md rounded-lg p-8 max-w-3xl mx-auto'>
        <h1 className='text-3xl font-bold text-gray-800 mb-6 text-center'>Contact Us</h1>
        <p className='text-gray-700 mb-6 text-center'>
          We'd love to hear from you! Please fill out the form below.
        </p>

        {success && (
          <div className='bg-green-100 text-green-700 p-3 mb-4 rounded text-center font-medium'>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-semibold text-gray-600 mb-1'>Name</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.name ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-green-500'
              }`}
              placeholder='Your Name'
            />
            {errors.name && <p className='text-sm text-red-600 mt-1'>{errors.name}</p>}
          </div>

          <div>
            <label className='block text-sm font-semibold text-gray-600 mb-1'>Email</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-green-500'
              }`}
              placeholder='you@example.com'
            />
            {errors.email && <p className='text-sm text-red-600 mt-1'>{errors.email}</p>}
          </div>

          <div>
            <label className='block text-sm font-semibold text-gray-600 mb-1'>Message</label>
            <textarea
              rows='4'
              name='message'
              value={formData.message}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.message ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-green-500'
              }`}
              placeholder='Your message...'
            />
            {errors.message && <p className='text-sm text-red-600 mt-1'>{errors.message}</p>}
          </div>

          <button
            type='submit'
            className='bg-green-700 hover:bg-yellow-600 text-white px-6 py-2 rounded font-semibold w-full'
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
