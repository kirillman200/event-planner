import AuthForm from './AuthForm';

export default function RegisterForm() {
    const handleRegister = (form) => {
        return fetch('/api/events/register/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
    };

    return <AuthForm type='register' onSubmit={handleRegister} />;
}
