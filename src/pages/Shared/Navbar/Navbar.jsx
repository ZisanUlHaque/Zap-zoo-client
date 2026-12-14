import React from 'react';
import Logo from '../../../components/logo';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';


const NavBar = () => {

    const { user, logOut } = useAuth();

    const handleLogOut = () => {
        logOut()
            .then()
            .catch(error => {
                console.log(error)
            })
    }

    const navLinkClass = ({ isActive }) =>
        `rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/25 text-secondary font-semibold' : 'hover:bg-base-200'}`;

    const links = <>
        <li><NavLink className={navLinkClass} to="/" end>Home</NavLink></li>
        <li><NavLink className={navLinkClass} to="/send-parcel">Send a Parcel</NavLink></li>
        <li><NavLink className={navLinkClass} to="/rider">Be a Rider</NavLink></li>
        <li><NavLink className={navLinkClass} to="/coverage">Coverage Areas</NavLink></li>
        {
            user && <>
                <li><NavLink className={navLinkClass} to="/dashboard/my-parcels">My Parcels</NavLink></li>
                <li><NavLink className={navLinkClass} to="/dashboard">Dashboard</NavLink></li>
            </>
        }
    </>
    return (
        <div className="navbar bg-base-100/90 backdrop-blur-md border-b border-base-200 sticky top-0 z-50 px-2 sm:px-6 rounded-b-xl">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow-lg border border-base-200 gap-1">
                        {links}
                    </ul>
                </div>
                <div className="px-1 sm:px-2">
                    <Logo></Logo>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-2">
                {
                    user ? (
                        <div className="flex items-center gap-2">
                            {user.photoURL && (
                                <div className="avatar hidden sm:inline-flex">
                                    <div className="w-9 rounded-full ring-2 ring-primary ring-offset-1">
                                        <img src={user.photoURL} alt={user.displayName || 'User'} />
                                    </div>
                                </div>
                            )}
                            <button onClick={handleLogOut} className="btn btn-outline btn-sm sm:btn-md rounded-xl">Log Out</button>
                        </div>
                    ) : (
                        <Link className='btn btn-outline btn-sm sm:btn-md rounded-xl' to="/login">Log in</Link>
                    )
                }
                <Link
                    className='btn btn-primary text-black font-semibold btn-sm sm:btn-md rounded-xl hidden sm:inline-flex shadow-sm hover:shadow'
                    to="/rider">Be a Rider</Link>
            </div>
        </div>
    );
};

export default NavBar;