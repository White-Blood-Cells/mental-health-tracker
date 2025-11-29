import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { ArrowLeft, Sparkles } from 'lucide-react';

const SUGGESTIONS = {
    'Great': [
        "Keep up the momentum! Share your positivity with a friend.",
        "Take a moment to reflect on what went well today.",
        "Use this energy to tackle a challenge you've been putting off."
    ],
    'Good': [
        "You're doing well! Maintain this balance.",
        "A short walk could make your day even better.",
        "Listen to your favorite music to stay in the zone."
    ],
    'Okay': [
        "It's okay to just be okay. Be gentle with yourself.",
        "Maybe try a 5-minute meditation to reset.",
        "Hydrate and take a deep breath."
    ],
    'Low': [
        "It's a tough moment, but it will pass.",
        "Reach out to a friend or loved one.",
        "Try to get some rest or sleep early tonight."
    ],
    'Bad': [
        "I'm sorry you're feeling this way. Remember you are not alone.",
        "Focus on getting through the next hour.",
        "Consider doing something small that brings you comfort."
    ]
};

const Insights = () => {
    const [moods, setMoods] = useState([]);
    const [insight, setInsight] = useState(null);

    useEffect(() => {
        const storedMoods = storage.getMoods();
        setMoods(storedMoods);

        if (storedMoods.length > 0) {
            const lastMood = storedMoods[storedMoods.length - 1];
            const possibleSuggestions = SUGGESTIONS[lastMood.label] || SUGGESTIONS['Okay'];
            const randomSuggestion = possibleSuggestions[Math.floor(Math.random() * possibleSuggestions.length)];
            setInsight({
                mood: lastMood.label,
                text: randomSuggestion
            });
        }
    }, []);

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </Link>

            <h1 className="heading-1">Insights & Suggestions</h1>

            {insight ? (
                <div className="glass-panel card animate-fade-in" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                    <Sparkles size={48} style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem' }} />
                    <h2 className="heading-2">Based on your recent mood: {insight.mood}</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginTop: '1rem', fontStyle: 'italic' }}>
                        "{insight.text}"
                    </p>
                </div>
            ) : (
                <div className="glass-panel card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>Track your mood to get personalized insights.</p>
                    <Link to="/mood" className="btn btn-primary" style={{ marginTop: '1rem' }}>Track Mood</Link>
                </div>
            )}

            <div style={{ marginTop: '3rem' }}>
                <h2 className="heading-2">Mood History</h2>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    {moods.length > 0 ? (
                        <ul style={{ listStyle: 'none' }}>
                            {moods.slice().reverse().map((m, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0', borderBottom: i < moods.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                    <span style={{ fontSize: '1.5rem' }}>{m.emoji}</span>
                                    <div>
                                        <p style={{ fontWeight: '600' }}>{m.label}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(m.date).toLocaleString()}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={{ color: 'var(--text-secondary)' }}>No history yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Insights;
