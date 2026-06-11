'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
    const router = useRouter();
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [user, setUser] = useState({ email: '', role: '' });

    const handleLogout = useCallback(() => {
        localStorage.clear();
        router.push('/');
    }, [router]);

    const loadTasks = useCallback(async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('/api/v1/tasks', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.status === 401 || res.status === 403) {
                handleLogout();
                return;
            }
            const data = await res.json();
            setTasks(data);
        } catch (err) {
            console.error(err);
        }
    }, [handleLogout]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('email');
        const role = localStorage.getItem('role');

        if (!token) {
            router.push('/');
        } else {
            setUser({ email, role });
            loadTasks();
        }
    }, [router, loadTasks]);

    const createTask = async () => {
        if (!title) return;
        const token = localStorage.getItem('token');
        await fetch('/api/v1/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ title, description })
        });
        setTitle('');
        setDescription('');
        loadTasks();
    };

    const deleteTask = async (id) => {
        const token = localStorage.getItem('token');
        await fetch(`/api/v1/tasks/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        loadTasks();
    };

    const isAdmin = user.role === 'admin';

    return (
        <div className="min-h-screen bg-[#0b0f19] text-gray-200 p-4 md:p-8">
            <div className={`max-w-4xl w-full mx-auto bg-[#111827]/80 backdrop-blur-md p-6 md:p-8 rounded-xl border ${isAdmin ? 'border-emerald-900/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'border-gray-800 shadow-[0_0_20px_rgba(99,102,241,0.15)]'}`}>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800 pb-6 mb-6 gap-4">
                    <div>
                        <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Secure Environment</span>
                        <h2 className="text-2xl font-bold text-white mt-0.5">Control Center</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold tracking-wider ${isAdmin ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'}`}>
                                ACCESS: {user.role?.toUpperCase()}
                            </span>
                            <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="w-full sm:w-auto bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-400 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors">Terminate Session</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <div className="md:col-span-2 space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-indigo-500 pl-2">Publish Asset</h3>
                        <div className="bg-[#1f2937]/30 p-4 rounded-lg border border-gray-800 space-y-3">
                            <div>
                                <label class="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">Asset Title</label>
                                <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Run Audit" className="w-full p-2.5 bg-[#111827] rounded border border-gray-700 text-white focus:outline-none focus:border-indigo-500 text-xs" />
                            </div>
                            <div>
                                <label class="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">Description</label>
                                <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" placeholder="Identify edge cases..." className="w-full p-2.5 bg-[#111827] rounded border border-gray-700 text-white focus:outline-none focus:border-indigo-500 text-xs resize-none"></textarea>
                            </div>
                            <button onClick={createTask} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded text-xs font-bold tracking-wide transition-colors">Commit to Array</button>
                        </div>
                    </div>

                    <div className="md:col-span-3 space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-indigo-500 pl-2">Data Feed Monitor</h3>
                        
                        {isAdmin && (
                            <div className="text-xs p-3 bg-emerald-950/30 border border-emerald-800/40 text-emerald-400 rounded-lg">
                                ⚡ <strong>Admin Mode Active:</strong> You hold cross-entity drop permissions.
                            </div>
                        )}

                        <ul className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                            {tasks.length === 0 ? (
                                <li className="text-xs text-gray-500 text-center py-8 bg-[#1f2937]/10 rounded-lg border border-dashed border-gray-800">No active assets detected in pipeline.</li>
                            ) : (
                                tasks.map(task => (
                                    <li key={task.id} className="bg-[#1f2937]/20 border border-gray-800 p-3.5 rounded-lg flex justify-between items-start hover:border-gray-700 transition-colors">
                                        <div className="space-y-1 max-w-[80%]">
                                            <strong className="text-white text-xs block tracking-wide">{task.title}</strong>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">{task.description || <span className="text-gray-600 italic">No description</span>}</p>
                                            <span class="text-[9px] text-indigo-400 font-semibold block pt-1">OWNER: {task.createdBy}</span>
                                        </div>
                                        {isAdmin && (
                                            <button onClick={() => deleteTask(task.id)} className="text-[10px] bg-red-950/60 hover:bg-red-900/80 text-red-400 border border-red-900/60 px-2 py-1 rounded transition-colors mt-0.5">DROP</button>
                                        )}
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
}