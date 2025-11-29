import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { storage } from '../services/storage';
import { ArrowLeft, LogOut, Moon, Sun, User } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Profile = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [moodData, setMoodData] = useState([]);

    useEffect(() => {
        const moods = storage.getMoods();
        // Transform mood data for chart
        // Mapping mood labels to numeric values for the graph
        const moodValueMap = { 'Great': 5, 'Good': 4, 'Okay': 3, 'Low': 2, 'Bad': 1 };

        const data = moods.slice(-14).map(m => ({ // Last 14 entries
            date: new Date(m.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
            value: moodValueMap[m.label],
            label: m.label,
            emoji: m.emoji
        }));
        setMoodData(data);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </Link>

            <div className="glass-panel card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                    <User size={48} />
                </div>
                <div>
                    <h1 className="heading-2" style={{ marginBottom: '0.25rem' }}>{user?.name}</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>{user?.email}</p>
                </div>
            </div>

            <div className="glass-panel card" style={{ marginBottom: '2rem' }}>
                <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Preferences</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
                        <span>Appearance</span>
                    </div>
                    <button onClick={toggleTheme} className="btn btn-secondary">
                        Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
                    </button>
                </div>
            </div>

            <div className="glass-panel card" style={{ marginBottom: '2rem' }}>
                <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Mood Trends</h2>
                <div style={{ height: '300px', width: '100%' }}>
                    {moodData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={moodData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" />
                                <XAxis dataKey="date" stroke="var(--text-secondary)" tick={{ fontSize: 12 }} />
                                <YAxis domain={[1, 5]} hide />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
                                    formatter={(value, name, props) => [props.payload.label, 'Mood']}
                                />
                                <Line type="monotone" dataKey="value" stroke="var(--accent-primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', paddingTop: '4rem' }}>
                            Not enough data to show trends. Start tracking your mood!
                        </p>
                    )}
                </div>
            </div>

            <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                <LogOut size={20} style={{ marginRight: '0.5rem' }} /> Sign Out
            </button>
        </div>
    );
};

export default Profile;
