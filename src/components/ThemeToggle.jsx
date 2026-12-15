import React, { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => localStorage.getItem('duronto-theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('duronto-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className="btn btn-ghost btn-circle btn-sm sm:btn-md"
        >
            {theme === 'light' ? <FiMoon className="text-lg" /> : <FiSun className="text-lg text-primary" />}
        </button>
    );
};

export default ThemeToggle;
