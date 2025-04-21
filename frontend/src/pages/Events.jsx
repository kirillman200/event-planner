import { useEffect, useRef, useState } from 'react';
import { Gantt, Willow } from 'wx-react-gantt';
import { RestDataProvider } from 'wx-gantt-data-provider';
import 'wx-react-gantt/dist/gantt.css';
import '../styles/Events.css';
import Gear from '../assets/Gear';

const API_BASE = 'http://localhost:8000/api'; // should be env variable, but in the case of test task it's ok

const taskTypes = [
    { id: 'task', label: 'Task' },
    { id: 'summary', label: 'Summary task' },
    { id: 'milestone', label: 'Milestone' },
    { id: 'urgent', label: 'Urgent' },
    { id: 'narrow', label: 'Narrow' },
    { id: 'progress', label: 'Progress' },
    { id: 'round', label: 'Rounded' },
];

const scales = [
    { unit: 'month', step: 1, format: 'MMMM yyyy' },
    { unit: 'day', step: 1, format: 'd' },
];

class MyRestDataProvider extends RestDataProvider {
    constructor(baseURL, token) {
        super(baseURL);
        this.token = token;
    }

    send(url, method, data = {}, headers = {}) {
        if (!url.endsWith('/')) url += '/';
        return super.send(url, method, data, {
            Authorization: `Bearer ${this.token}`,
            'Content-Type': 'application/json',
            ...headers,
        });
    }
}

export default function EventsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [allTasks, setAllTasks] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);

    const apiRef = useRef(null);
    const restProvider = useRef(null);

    useEffect(() => {
        const token = localStorage.getItem('token');

        const fetchOptions = {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        };

        Promise.all([
            fetch(`${API_BASE}/events/tasks/`, fetchOptions).then((res) =>
                res.json()
            ),
            fetch(`${API_BASE}/events/links/`, fetchOptions).then((res) =>
                res.json()
            ),
        ])
            .then(([taskData, linkData]) => {
                const parsedTasks = (taskData.tasks || []).map((task) => ({
                    ...task,
                    start: new Date(task.start),
                    end: new Date(task.end),
                }));
                setAllTasks(parsedTasks);
                setTasks(parsedTasks);
                setLinks(linkData);
            })
            .catch((err) => console.error('Failed to fetch data:', err))
            .finally(() => setLoading(false));

        restProvider.current = new MyRestDataProvider(`${API_BASE}/events`, token);
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (!apiRef.current || !restProvider.current) return;

            apiRef.current.setNext(restProvider.current);

            apiRef.current.intercept('add-task', ({ task }) => {
                const cleanTask = {
                    ...task,
                    start: new Date(task.start ?? Date.now()),
                    end: new Date(task.end ?? Date.now() + 3600000),
                    progress: task.progress ?? 0,
                    text: task.text ?? 'Untitled',
                    details: task.details ?? '',
                };

                console.log('✅ Cleaned task for Gantt', cleanTask);
                return cleanTask;
            });

            apiRef.current.intercept('update-task', (task) => {
                console.log('[update-task raw]', task);
                task.progress ??= 0;
            });
        }, 200);

        return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
        const filtered = allTasks.filter((task) => {
            const matchesText = task.text
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchesType = selectedType ? task.type === selectedType : true;
            return matchesText && matchesType;
        });
        setTasks(filtered);
    }, [searchTerm, selectedType, allTasks]);

    return (
        <div className='p-4'>
            <link
                rel='stylesheet'
                href='https://cdn.svar.dev/fonts/wxi/wx-icons.css'
            />
            <h2 className='text-2xl font-bold mb-4 text-dark'>Event Timeline</h2>

            <div className='flex flex-col md:flex-row gap-4 mb-4'>
                <input
                    type='text'
                    placeholder='Search events...'
                    className='p-2 border border-gray-300 rounded w-full md:max-w-sm'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className='p-2 border border-gray-300 rounded w-full md:max-w-sm'
                >
                    <option value=''>All Types</option>
                    {taskTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                            {type.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className='min-h-96'>
                {loading ? (
                    <div className='rounded shadow-sm p-2 min-h-96 flex items-center justify-center'>
                        <Gear />
                    </div>
                ) : (
                    <div className='rounded-2xl shadow-sm p-2 bg-white h-[50vh]'>
                        <Willow>
                            <Gantt
                                api={apiRef}
                                tasks={tasks}
                                links={links}
                                scales={scales}
                                taskTypes={taskTypes}
                            />
                        </Willow>
                    </div>
                )}
            </div>
        </div>
    );
}
