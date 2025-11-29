import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { ArrowLeft } from 'lucide-react';

const MOOD_OPTIONS = [
    { emoji: '😄', label: 'Great', color: '#22c55e' },
    { emoji: '🙂', label: 'Good', color: '#3b82f6' },
    { emoji: '😐', label: 'Okay', color: '#eab308' },
    { emoji: '😔', label: 'Low', color: '#f97316' },
    { emoji: '😫', label: 'Bad', color: '#ef4444' },
];

const MoodTracker = () => {
    const [selectedMood, setSelectedMood] = useState(null);
    const [note, setNote] = useState('');
    const navigate = useNavigate();

    const handleSave = () => {
        if (!selectedMood) return;
        storage.addMood({ ...selectedMood, note });
        navigate('/');
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '600px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </Link>

            <h1 className="heading-1">How are you feeling?</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Select the emoji that best represents your mood right now.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                {MOOD_OPTIONS.map((mood) => (
                    <button
                        key={mood.label}
                        onClick={() => setSelectedMood(mood)}
                        className="glass-panel"
                        style={{
                            padding: '1rem 0.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            border: selectedMood?.label === mood.label ? `2px solid ${mood.color}` : '1px solid var(--glass-border)',
                            background: selectedMood?.label === mood.label ? 'rgba(255,255,255,0.05)' : 'var(--glass-bg)',
                            transform: selectedMood?.label === mood.label ? 'scale(1.05)' : 'scale(1)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <span style={{ fontSize: '2rem' }}>{mood.emoji}</span>
                        <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>{mood.label}</span>
                    </button>
                ))}
            </div>

            <div className="glass-panel card" style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '600' }}>Add a note (optional)</label>
                <textarea
                    className="input-field"
                    rows="4"
                    placeholder="What's on your mind?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    style={{ resize: 'none' }}
                ></textarea>
            </div>

            <button
                onClick={handleSave}
                disabled={!selectedMood}
                className="btn btn-primary"
                style={{ width: '100%', opacity: selectedMood ? 1 : 0.5, cursor: selectedMood ? 'pointer' : 'not-allowed' }}
            >
                Save Mood
            </button>
        </div>
    );
};

export default MoodTracker;
