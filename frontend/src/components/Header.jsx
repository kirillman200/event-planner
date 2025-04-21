import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

export default function Header() {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className='bg-dark text-white p-4 flex justify-between items-center'>
            <h1 className='text-lg font-semibold'>
                <Link to='/'>Event Planner </Link>
            </h1>
            <nav className='flex items-center space-x-4'>
                <Link
                    to='/dashboard'
                    className='hover:underline hover:text-lime transition'
                >
                    Dashboard
                </Link>
                <Link
                    to='/events'
                    className='hover:underline hover:text-lime transition'
                >
                    Events
                </Link>
                <button
                    onClick={handleLogout}
                    className='bg-lime hover:bg-lime/70 px-3 py-1 rounded text-sm text-dark font-semibold transition-all duration-200 ease-in-out'
                >
                    Logout
                </button>
            </nav>
        </header>
    );
}
