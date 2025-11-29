import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User } from 'lucide-react';

const Header = ({ title, subtitle }) => {
    const { user } = useAuth();

    return (
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
                <h1 className="heading-1">{title || `Hello, ${user?.name}`}</h1>
                {subtitle && <p style={{ color: 'var(--text-secondary)' }}>{subtitle}</p>}
            </div>
            <Link to="/profile" className="btn btn-secondary" style={{ padding: '0.75rem', borderRadius: '50%' }} aria-label="Profile">
                <User size={24} />
            </Link>
        </header>
    );
};

export default Header;
