import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Link, useLocation, useNavigate } from 'react-router';

import axios from 'axios';
import useAuth from '../../hooks/useAuth';
import SocialLogin from './SocailLogin';
import useAxios from '../../hooks/useAxios';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { registerUser, updateUserProfile } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxios();
    const [authError, setAuthError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleRegistration = async (data) => {
        setAuthError('');
        setIsSubmitting(true);
        const profileImg = data.photo[0];

        try {
            await registerUser(data.email, data.password);

            // 1. store the image in form data
            const formData = new FormData();
            formData.append('image', profileImg);

            // 2. send the photo to store and get the url
            const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;
            const imgRes = await axios.post(image_API_URL, formData);
            const photoURL = imgRes.data.data.url;

            const userInfo = {
                email: data.email,
                displayName: data.name,
                photoURL: photoURL
            };

            await axiosSecure.post('/users', userInfo);

            // update user profile to firebase
            await updateUserProfile({
                displayName: data.name,
                photoURL: photoURL
            });

            navigate(location.state || '/', { replace: true });
        } catch (error) {
            setAuthError(error?.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="card bg-base-100 w-full mx-auto max-w-md shrink-0 shadow-2xl border border-base-200 p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-center">Welcome to Zhap-Shift</h3>
            <p className='text-center text-sm text-base-content/70 mt-1'>Please Register</p>
            <form className="card-body px-0 pb-2" onSubmit={handleSubmit(handleRegistration)}>
                <fieldset className="fieldset space-y-1">
                    {/* name field */}
                    <label className="label">Name</label>
                    <input type="text" {...register('name', { required: true })} className="input w-full" placeholder="Your Name" />
                    {errors.name?.type === 'required' && <p className='text-red-500 text-sm'>Name is required.</p>}

                    {/* photo image field */}
                    <label className="label mt-2">Photo</label>
                    <input type="file" accept="image/*" {...register('photo', { required: true })} className="file-input w-full" />
                    {errors.photo?.type === 'required' && <p className='text-red-500 text-sm'>Photo is required.</p>}

                    {/* email field */}
                    <label className="label mt-2">Email</label>
                    <input type="email" {...register('email', { required: true })} className="input w-full" placeholder="Email" />
                    {errors.email?.type === 'required' && <p className='text-red-500 text-sm'>Email is required.</p>}

                    {/* password */}
                    <label className="label mt-2">Password</label>
                    <input type="password" {...register('password', {
                        required: true,
                        minLength: 6,
                        pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/
                    })} className="input w-full" placeholder="Password" />
                    {
                        errors.password?.type === 'required' && <p className='text-red-500 text-sm'>Password is required.</p>
                    }
                    {
                        errors.password?.type === 'minLength' && <p className='text-red-500 text-sm'>
                            Password must be 6 characters or longer
                        </p>
                    }
                    {
                        errors.password?.type === 'pattern' && <p className='text-red-500 text-sm'>Password must have at least one uppercase, at least one lowercase, at least one number, and at least one special character</p>
                    }

                    {authError && <p className='text-red-500 text-sm mt-2'>{authError}</p>}

                    <button disabled={isSubmitting} className="btn btn-primary text-black mt-4 w-full">
                        {isSubmitting ? <span className="loading loading-spinner loading-sm"></span> : 'Register'}
                    </button>
                </fieldset>
                <p className="text-sm text-center mt-2">Already have an account? <Link
                    state={location.state}
                    className='text-blue-500 underline font-medium'
                    to="/login">Login</Link></p>
            </form>
            <SocialLogin></SocialLogin>
        </div>
    );
};

export default Register;