import React from 'react';
import Logo from '../components/logo';
import { Outlet } from 'react-router';
import Authimg from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-base-200/70 via-base-100 to-primary/15'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 min-h-screen flex flex-col'>
                <div>
                    <Logo></Logo>
                </div>
                <div className='flex-1 flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-12 py-8'>
                    <div className='w-full lg:flex-1'>
                        <Outlet></Outlet>
                    </div>
                    <div className='hidden lg:flex flex-1 justify-center'>
                        <img src={Authimg} alt="Authentication illustration" className='w-full max-w-lg object-contain drop-shadow-md' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;