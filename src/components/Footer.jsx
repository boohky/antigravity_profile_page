import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '2rem 0',
            textAlign: 'center',
            background: 'var(--bg-primary)',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            borderTop: '1px solid var(--glass-border)'
        }}>
            <p>&copy; {new Date().getFullYear()} Boae Yu. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
