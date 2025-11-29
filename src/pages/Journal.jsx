import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { ArrowLeft, Plus, X, ChevronRight } from 'lucide-react';

const Journal = () => {
    const [entries, setEntries] = useState([]);
    const [isWriting, setIsWriting] = useState(false);
    const [newEntryTitle, setNewEntryTitle] = useState('');
    const [newEntryContent, setNewEntryContent] = useState('');

    useEffect(() => {
        setEntries(storage.getJournal().reverse());
    }, [isWriting]);

    const handleSave = () => {
        if (!newEntryTitle || !newEntryContent) return;
        storage.addJournalEntry({ title: newEntryTitle, content: newEntryContent });
        setIsWriting(false);
        setNewEntryTitle('');
        setNewEntryContent('');
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={20} /> Back
                </Link>
                {!isWriting && (
                    <button onClick={() => setIsWriting(true)} className="btn btn-primary">
                        <Plus size={20} style={{ marginRight: '0.5rem' }} /> New Entry
                    </button>
                )}
            </div>

            <h1 className="heading-1">Journal</h1>

            {isWriting ? (
                <div className="glass-panel card animate-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 className="heading-2" style={{ marginBottom: 0 }}>New Entry</h2>
                        <button onClick={() => setIsWriting(false)} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
                            <X size={20} />
                        </button>
                    </div>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Title"
                        value={newEntryTitle}
                        onChange={(e) => setNewEntryTitle(e.target.value)}
                        style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}
                    />
                    <textarea
                        className="input-field"
                        rows="10"
                        placeholder="Write your thoughts here..."
                        value={newEntryContent}
                        onChange={(e) => setNewEntryContent(e.target.value)}
                        style={{ resize: 'vertical', marginBottom: '1.5rem' }}
                    ></textarea>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button onClick={handleSave} className="btn btn-primary">Save Entry</button>
                    </div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {entries.length > 0 ? (
                        entries.map((entry) => (
                            <Link to={`/journal/${entry.id}`} key={entry.id} className="glass-panel card animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.25rem' }}>{entry.title}</h3>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                        {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                    </span>
                                </div>
                                <ChevronRight size={20} style={{ color: 'var(--text-secondary)' }} />
                            </Link>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                            No journal entries yet. Start writing!
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Journal;
