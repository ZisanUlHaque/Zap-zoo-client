import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Link, useLocation, useNavigate } from 'react-router';

import useAuth from '../../hooks/useAuth';
import SocialLogin from './SocailLogin';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { signInUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [authError, setAuthError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = (data) => {
        setAuthError('');
        setIsSubmitting(true);
        signInUser(data.email, data.password)
            .then(() => {
                navigate(location?.state || '/', { replace: true });
            })
            .catch(error => {
                setAuthError(error?.message || 'Failed to login. Please check your credentials.');
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    }

    return (
        <div className="card bg-base-100 w-full mx-auto max-w-md shrink-0 shadow-2xl border border-base-200 p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-center">Welcome back</h3>
            <p className='text-center text-sm text-base-content/70 mt-1'>Please Login</p>
            <form className="card-body px-0 pb-2" onSubmit={handleSubmit(handleLogin)}>
                <fieldset className="fieldset space-y-1">
                    {/* email field */}
                    <label className="label">Email</label>
                    <input type="email" {...register('email', { required: true })} className="input w-full" placeholder="Email" />
                    {
                        errors.email?.type === 'required' && <p className='text-red-500 text-sm'>Email is required</p>
                    }

                    {/* password field */}
                    <label className="label mt-2">Password</label>
                    <input type="password" {...register('password', { required: true, minLength: 6 })} className="input w-full" placeholder="Password" />
                    {
                        errors.password?.type === 'required' && <p className='text-red-500 text-sm'>Password is required</p>
                    }
                    {
                        errors.password?.type === 'minLength' && <p className='text-red-500 text-sm'>Password must be 6 characters or longer</p>
                    }

                    {authError && <p className='text-red-500 text-sm mt-2'>{authError}</p>}

                    <div className="mt-1"><span className="text-sm text-base-content/70">Forgot password?</span></div>
                    <button disabled={isSubmitting} className="btn btn-primary text-black mt-4 w-full">
                        {isSubmitting ? <span className="loading loading-spinner loading-sm"></span> : 'Login'}
                    </button>
                </fieldset>
                <p className="text-sm text-center mt-2">New to Zhap-Shift? <Link
                    state={location.state}
                    className='text-blue-500 underline font-medium'
                    to="/register">Register</Link></p>
            </form>
            <SocialLogin></SocialLogin>
        </div>
    );
};

export default Login;