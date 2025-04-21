import { Routes, Route, Navigate } from 'react-router-dom';
import AuthGate from './components/AuthGate';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EventsPage from './pages/Events';

function App() {
    return (
        <AuthGate>
            <Layout>
                <Routes>
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='*' element={<Navigate to='/dashboard' />} />
                    <Route path='events' element={<EventsPage />} />
                </Routes>
            </Layout>
        </AuthGate>
    );
}

export default App;
