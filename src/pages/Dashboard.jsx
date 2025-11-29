import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storage } from '../services/storage';
import Header from '../components/Header';
import { Smile, BookOpen, Lightbulb, Activity } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [moods, setMoods] = useState([]);
    const [journalEntries, setJournalEntries] = useState([]);

    useEffect(() => {
        setMoods(storage.getMoods());
        setJournalEntries(storage.getJournal());
    }, []);

    const getLatestMood = () => {
        if (moods.length === 0) return null;
        return moods[moods.length - 1];
    };

    const latestMood = getLatestMood();

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <Header subtitle="Here's your mental wellness overview" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {/* Mood Card */}
                <div className="glass-panel card animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                            <Smile size={24} />
                        </div>
                        <Link to="/mood" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>Track</Link>
                    </div>
                    <h2 className="heading-2">Mood</h2>
                    {latestMood ? (
                        <div>
                            <p style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>{latestMood.emoji} {latestMood.label}</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Last check-in: {new Date(latestMood.date).toLocaleDateString()}</p>
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-secondary)' }}>No mood tracked yet today.</p>
                    )}
                </div>

                {/* Journal Card */}
                <div className="glass-panel card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.2)', borderRadius: '50%', color: 'var(--accent-secondary)' }}>
                            <BookOpen size={24} />
                        </div>
                        <Link to="/journal" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>Write</Link>
                    </div>
                    <h2 className="heading-2">Journal</h2>
                    <p style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{journalEntries.length}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total entries written</p>
                </div>

                {/* Insights Card */}
                <div className="glass-panel card animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(6, 182, 212, 0.2)', borderRadius: '50%', color: 'var(--accent-tertiary)' }}>
                            <Lightbulb size={24} />
                        </div>
                        <Link to="/insights" className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>View</Link>
                    </div>
                    <h2 className="heading-2">Insights</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Get personalized suggestions based on your mood patterns.</p>
                </div>
            </div>

            <section className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Recent Activity</h2>
                <div className="glass-panel" style={{ padding: '0' }}>
                    {journalEntries.length > 0 || moods.length > 0 ? (
                        <div style={{ padding: '1.5rem' }}>
                            <p style={{ color: 'var(--text-secondary)' }}>Activity log coming soon...</p>
                        </div>
                    ) : (
                        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            <Activity size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                            <p>No activity yet. Start by tracking your mood!</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
