import { useContext } from 'react';
import AuthForm from './AuthForm';
import { AuthContext } from '../context/AuthContext';

export default function LoginForm() {
    const { login } = useContext(AuthContext);

    const handleLogin = async (form) => {
        const res = await fetch('/api/token/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });

        if (res.ok) {
            const data = await res.json();
            login(data.access, data.refresh);
        }

        return res;
    };

    return <AuthForm type='login' onSubmit={handleLogin} />;
}
