import { useState } from 'react';

export default function AuthForm({ onSubmit, type = 'login' }) {
    const [form, setForm] = useState({ username: '', password: '' });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const validate = () => {
        const errs = {};
        if (!form.username.trim()) {
            errs.username = 'Username is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.username)) {
            errs.username = 'Invalid email format';
        }

        if (!form.password.trim()) {
            errs.password = 'Password is required';
        } else if (form.password.length < 6) {
            errs.password = 'Password must be at least 6 characters';
        }

        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        const validationErrors = validate();
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) return;

        try {
            const res = await onSubmit(form);

            if (res.ok) {
                setMessage(
                    type === 'register' ? 'User created! You can now login.' : ''
                );
                setForm({ username: '', password: '' });
            } else {
                const data = await res.json();
                setMessage(data?.error || 'Something went wrong.');
            }
        } catch (err) {
            setMessage('Server error. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className='space-y-4'>
            <h3 className='text-lg font-semibold capitalize'>{type}</h3>

            <input
                className='w-full p-2 border rounded'
                placeholder='Email'
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            {errors.username && (
                <p className='text-sm text-red-500'>{errors.username}</p>
            )}

            <input
                className='w-full p-2 border rounded'
                type='password'
                placeholder='Password'
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && (
                <p className='text-sm text-red-500'>{errors.password}</p>
            )}

            <button
                type='submit'
                disabled={Object.keys(validate()).length > 0}
                className='w-full bg-lime text-dark font-semibold p-2 rounded hover:bg-dark hover:text-white disabled:opacity-50 transition-all duration-200 ease-in-out'
            >
                {type === 'register' ? 'Register' : 'Login'}
            </button>

            {message && <p className='text-sm text-gray-600'>{message}</p>}
        </form>
    );
}
