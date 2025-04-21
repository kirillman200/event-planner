import React from 'react';
import Header from './Header';

export default function Layout({ children }) {
    return (
        <div className='min-h-screen flex flex-col bg-gray-50 text-gray-900'>
            <Header />

            <main className='flex-grow container mx-auto p-4'>{children}</main>

            <footer className='bg-dark text-white p-4 text-center'>
                &copy; 2025 Event Planner
            </footer>
        </div>
    );
}
