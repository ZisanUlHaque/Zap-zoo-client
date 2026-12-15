import React from 'react';
import Logo from '../../../components/logo';
import ThemeToggle from '../../../components/ThemeToggle';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const NavBar = () => {
    const { user, logOut } = useAuth();

    const handleLogOut = () => {
        logOut()
            .then()
            .catch(error => {
                console.log(error);
            });
    };

    const navLinkClass = ({ isActive }) =>
        `rounded-lg font-medium whitespace-nowrap transition-colors ${isActive ? 'bg-primary text-black font-semibold' : 'hover:bg-base-200'}`;

    const links = (
        <>
            <li><NavLink className={navLinkClass} to="/" end>Home</NavLink></li>
            <li><NavLink className={navLinkClass} to="/send-parcel">Send Parcel</NavLink></li>
            <li><NavLink className={navLinkClass} to="/coverage">Coverage</NavLink></li>
            <li><NavLink className={navLinkClass} to="/parcel-track">Track Parcel</NavLink></li>
            {user && (
                <li><NavLink className={navLinkClass} to="/dashboard">Dashboard</NavLink></li>
            )}
            <li className="sm:hidden"><NavLink className={navLinkClass} to="/rider">Be a Rider</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-base-100/90 backdrop-blur-md border-b border-base-200 sticky top-0 z-50 !px-0 gap-2">
            <div className="navbar-start w-auto lg:flex-1">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden px-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow-lg border border-base-200 gap-1"
                    >
                        {links}
                    </ul>
                </div>
                <div>
                    <Logo />
                </div>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1.5 flex-nowrap">
                    {links}
                </ul>
            </div>

            <div className="navbar-end flex-1 flex items-center justify-end gap-2 shrink-0">
                <ThemeToggle />

                {user ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-9 rounded-full ring-2 ring-primary ring-offset-1 ring-offset-base-100">
                                <img
                                    src={user.photoURL || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.displayName || 'User')}
                                    alt={user.displayName || 'User'}
                                />
                            </div>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-base-200 gap-1">
                            <li className="menu-title px-2 py-1 text-xs truncate">{user.displayName || user.email}</li>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><Link to="/dashboard/my-parcels">My Parcels</Link></li>
                            <li><button onClick={handleLogOut} className="text-error font-medium">Log Out</button></li>
                        </ul>
                    </div>
                ) : (
                    <Link className="btn btn-outline btn-sm sm:btn-md rounded-xl whitespace-nowrap" to="/login">
                        Log in
                    </Link>
                )}

                <Link
                    className="btn btn-primary text-black font-semibold btn-sm sm:btn-md rounded-xl hidden sm:inline-flex whitespace-nowrap shrink-0 shadow-sm hover:shadow"
                    to="/rider"
                >
                    Be a Rider
                </Link>
            </div>
        </div>
    );
};

export default NavBar;
