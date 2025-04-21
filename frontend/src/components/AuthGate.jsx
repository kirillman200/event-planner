import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import LoginForm from './LoginForm.jsx';
import RegisterForm from './RegisterForm';

export default function AuthGate({ children }) {
    const { token } = useContext(AuthContext);
    const [isLogin, setIsLogin] = useState(true);

    if (!token) {
        return (
            <div className='min-h-screen flex items-center justify-center bg-dark px-4'>
                <div className='bg-white shadow-lg rounded p-6 w-full max-w-md relative overflow-hidden'>
                    <div className='relative min-h-[210px]'>
                        <div
                            className={`transition-opacity duration-300 ease-in-out absolute top-0 left-0 w-full ${
                                isLogin
                                    ? 'opacity-100'
                                    : 'opacity-0 pointer-events-none'
                            }`}
                        >
                            <LoginForm />
                        </div>

                        <div
                            className={`transition-opacity duration-300 ease-in-out absolute top-0 left-0 w-full ${
                                isLogin
                                    ? 'opacity-0 pointer-events-none'
                                    : 'opacity-100'
                            }`}
                        >
                            <RegisterForm />
                        </div>
                    </div>

                    <p className='text-sm text-center text-dark mt-4'>
                        {isLogin ? (
                            <>
                                Don't have an account?{' '}
                                <button
                                    type='button'
                                    className='text-primary hover:underline font-medium'
                                    onClick={() => setIsLogin(false)}
                                >
                                    Register
                                </button>
                            </>
                        ) : (
                            <>
                                Already have an account?{' '}
                                <button
                                    type='button'
                                    className='text-primary hover:underline font-medium'
                                    onClick={() => setIsLogin(true)}
                                >
                                    Login
                                </button>
                            </>
                        )}
                    </p>
                </div>
            </div>
        );
    }

    return children;
}
