import React from 'react';
import { useForm, useWatch } from 'react-hook-form';

import useAuth from '../../hooks/useAuth';
import useAxios from '../../hooks/useAxios';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const Rider = () => {
    const {
        register,
        handleSubmit,
        control,
        // formState: { errors } 
    } = useForm();
    const { user } = useAuth();
    const axiosSecure = useAxios();

    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region);

    const regions = [...new Set(regionsDuplicate)];
    // explore useMemo useCallback
    const districtsByRegion = (region) => {
        const regionDistricts = serviceCenters.filter(c => c.region === region);
        const districts = regionDistricts.map(d => d.district);
        return districts;
    }

    const riderRegion = useWatch({ control, name: 'region' });

    const handleRiderApplication = data => {
        console.log(data);
        axiosSecure.post('/riders', data)
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your application has been submitted. We will reach to you in 145 days",
                        showConfirmButton: false,
                        timer: 2000
                    });
                }
            })
    }
    return (
        <div className="px-4 py-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-base-content">Be a Rider</h2>
            <form onSubmit={handleSubmit(handleRiderApplication)} className='mt-8 sm:mt-12 text-base-content'>

                {/* two column */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12'>
                    {/* rider Details */}

                    <fieldset className="fieldset">
                        <h4 className="text-2xl font-semibold">Rider Details</h4>
                        {/* rider name */}
                        <label className="label">Rider Name</label>
                        <input type="text" {...register('name', { required: true })}
                            defaultValue={user?.displayName}
                            className="input w-full" placeholder="Your Name" />

                        {/* rider email */}
                        <label className="label">Email</label>
                        <input type="email" {...register('email', { required: true })}
                            defaultValue={user?.email}
                            className="input w-full" placeholder="Your Email" />

                        {/* rider region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Regions</legend>
                            <select {...register('region', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a region</option>
                                {
                                    regions.map((r, i) => <option key={i} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* rider districts */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Districts</legend>
                            <select {...register('district', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a district</option>
                                {
                                    districtsByRegion(riderRegion).map((r, i) => <option key={i} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>


                        {/* rider address */}
                        <label className="label mt-4">Your Address</label>
                        <input type="text" {...register('address', { required: true })} className="input w-full" placeholder="Your Address" />


                    </fieldset>
                    {/* more Details */}
                    <fieldset className="fieldset">
                        <h4 className="text-2xl font-semibold">More Details</h4>
                        {/* driving license */}
                        <label className="label">Driving License</label>
                        <input type="text" {...register('license', { required: true })} className="input w-full" placeholder="Driving License" />

                        {/* nid */}
                        <label className="label">NID</label>
                        <input type="text" {...register('nid', { required: true })} className="input w-full" placeholder="NID" />


                        {/* Bike */}
                        <label className="label mt-4">BIKE</label>
                        <input type="text" {...register('bike', { required: true })} className="input w-full" placeholder="Bike" />


                    </fieldset>
                </div>
                <input type="submit" className='btn btn-primary mt-8 text-black w-full sm:w-auto' value="Apply as a Rider" />
            </form>
        </div>
    );
};

export default Rider;