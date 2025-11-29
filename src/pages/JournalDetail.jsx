import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { ArrowLeft } from 'lucide-react';

const JournalDetail = () => {
    const { id } = useParams();
    const [entry, setEntry] = useState(null);

    useEffect(() => {
        const entries = storage.getJournal();
        const foundEntry = entries.find(e => e.id.toString() === id);
        setEntry(foundEntry);
    }, [id]);

    if (!entry) {
        return (
            <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <Link to="/journal" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={20} /> Back to Journal
            </Link>

            <article className="glass-panel card animate-fade-in">
                <header style={{ marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <h1 className="heading-1" style={{ marginBottom: '0.5rem' }}>{entry.title}</h1>
                    <time style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {new Date(entry.date).toLocaleString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </time>
                </header>
                <div style={{ lineHeight: '1.8', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
                    {entry.content}
                </div>
            </article>
        </div>
    );
};

export default JournalDetail;
