import React from 'react';
import { Link } from 'react-router';

const Logo = ({ dark = false, textClassName = '' }) => {
    return (
        <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-primary flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-secondary"
                >
                    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
            </div>
            <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight whitespace-nowrap ${dark ? 'text-white' : 'text-secondary'} ${textClassName}`}>
                Zhap<span className="text-primary">-</span>Shift
            </span>
        </Link>
    );
};

export default Logo;