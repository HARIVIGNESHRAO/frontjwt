'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [feedback, setFeedback] = useState({ text: '', isError: false });

    useEffect(() => {
        if (localStorage.getItem('token')) {
            router.push('/dashboard');
        }
    }, [router]);

    const handleAuth = async (endpoint) => {
        if (!email || !password) {
            setFeedback({ text: 'All terminal parameters required.', isError: true });
            return;
        }

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.message || 'Transmission failure');

            if (endpoint.includes('login')) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.role);
                localStorage.setItem('email', data.email);
                router.push('/dashboard');
            } else {
                setFeedback({ text: 'Registration successful. Proceed to Login.', isError: false });
            }
        } catch (err) {
            setFeedback({ text: err.message, isError: true });
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0f19] text-gray-200 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full bg-[#111827]/80 backdrop-blur-md p-8 rounded-xl border border-gray-800 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Access Terminal</h2>
                    <p className="text-xs text-gray-400 mt-1">Authenticate into the trading intelligence engine.</p>
                </div>

                {feedback.text && (
                    <div className={`p-3 mb-4 rounded-lg text-xs font-medium border ${feedback.isError ? 'bg-red-950/50 border-red-800/50 text-red-400' : 'bg-emerald-950/50 border-emerald-800/50 text-emerald-400'}`}>
                        {feedback.text}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-semibold">Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="dev@primetrade.ai" className="w-full p-3 bg-[#1f2937]/50 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-indigo-500 text-sm" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-semibold">Security Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full p-3 bg-[#1f2937]/50 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-indigo-500 text-sm" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-semibold">Assign Access Role (Testing Only)</label>
                        <select value={role} onChange={e => setRole(e.target.value)} className="w-full p-3 bg-[#1f2937]/50 rounded-lg border border-gray-700 text-gray-300 focus:outline-none focus:border-indigo-500 text-sm cursor-pointer">
                            <option value="user">Standard Trader Account (User)</option>
                            <option value="admin">System Administrator (Admin)</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button onClick={() => handleAuth('/api/v1/auth/login')} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg text-sm font-bold tracking-wide transition-all transform active:scale-95">Execute Login</button>
                        <button onClick={() => handleAuth('/api/v1/auth/register')} className="flex-1 bg-[#1f2937] hover:bg-gray-700 text-gray-300 p-3 rounded-lg text-sm font-medium tracking-wide transition-all border border-gray-700">Register</button>
                    </div>
                </div>
            </div>
        </div>
    );
}