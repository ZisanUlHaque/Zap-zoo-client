import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';


import useAuth from '../../hooks/useAuth';
import useAxios from '../../hooks/useAxios';
import Swal from 'sweetalert2';

const SendParcel = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors }
    } = useForm();
    const { user } = useAuth();
    const axiosSecure = useAxios();
    const navigate = useNavigate();

    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region);

    const regions = [...new Set(regionsDuplicate)];
    // explore useMemo useCallback
    const senderRegion = useWatch({ control, name: 'senderRegion' });
    const receiverRegion = useWatch({ control, name: 'receiverRegion' })

    const districtsByRegion = (region) => {
        const regionDistricts = serviceCenters.filter(c => c.region === region);
        const districts = regionDistricts.map(d => d.district);
        return districts;
    }


    const handleSendParcel = data => {
        console.log(data);

        const isDocument = data.parcelType === 'document';
        const isSameDistrict = data.senderDistrict === data.receiverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight) || 0;

        let cost = 0;
        if (isDocument) {
            cost = isSameDistrict ? 60 : 80;
        }
        else {
            if (parcelWeight < 3) {
                cost = isSameDistrict ? 110 : 150;
            }
            else {
                const minCharge = isSameDistrict ? 110 : 150;
                const extraWeight = parcelWeight - 3;
                const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;

                cost = minCharge + extraCharge;
            }
        }

        data.cost = cost;

        Swal.fire({
            title: "Agree with the Cost?",
            text: `You will be charged ${cost} taka!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "I agree!"
        }).then((result) => {
            if (result.isConfirmed) {
                // save the parcel info to the database
                axiosSecure.post('/parcels', data)
                    .then(res => {
                        if (res.data.insertedId) {
                            navigate('/dashboard/my-parcels');
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "Parcel has created. Please Pay",
                                showConfirmButton: false,
                                timer: 2000
                            });
                        }
                    });
            }
        });

    }

    return (
        <div className="px-4 py-6">
            <h2 className="text-3xl sm:text-5xl font-bold text-base-content">Send A Parcel</h2>
            <form onSubmit={handleSubmit(handleSendParcel)} className='mt-8 sm:mt-12 text-base-content'>
                {/* parcel type*/}
                <div className="flex flex-wrap gap-6">
                    <label className="label cursor-pointer gap-2">
                        <input type="radio" {...register('parcelType')} value="document" className="radio" defaultChecked />
                        <span>Document</span>
                    </label>
                    <label className="label cursor-pointer gap-2">
                        <input type="radio" {...register('parcelType')} value="non-document" className="radio" />
                        <span>Non-Document</span>
                    </label>
                </div>

                {/* parcel info: name, weight */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 my-8'>
                    <fieldset className="fieldset">
                        <label className="label">Parcel Name</label>
                        <input type="text" {...register('parcelName', { required: true })} className="input w-full" placeholder="Parcel Name" />
                        {errors.parcelName && <p className='text-red-500 text-sm'>Parcel name is required</p>}
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label">Parcel Weight (kg)</label>
                        <input type="number" step="0.1" min="0" {...register('parcelWeight', { required: true })} className="input w-full" placeholder="Parcel Weight" />
                        {errors.parcelWeight && <p className='text-red-500 text-sm'>Parcel weight is required</p>}
                    </fieldset>

                </div>

                {/* two column */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12'>
                    {/* sender Details */}

                    <fieldset className="fieldset">
                        <h4 className="text-2xl font-semibold">Sender Details</h4>
                        {/* sender name */}
                        <label className="label">Sender Name</label>
                        <input type="text" {...register('senderName', { required: true })} 
                        defaultValue={user?.displayName}
                        className="input w-full" placeholder="Sender Name" />

                        {/* sender email */}
                        <label className="label">Sender Email</label>
                        <input type="email" {...register('senderEmail', { required: true })}
                            defaultValue={user?.email}
                            className="input w-full" placeholder="Sender Email" />

                        {/* sender region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender Regions</legend>
                            <select {...register('senderRegion', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a region</option>
                                {
                                    regions.map((r, i) => <option key={i} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* sender districts */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender Districts</legend>
                            <select {...register('senderDistrict', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a district</option>
                                {
                                    districtsByRegion(senderRegion).map((r, i) => <option key={i} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>


                        {/* sender address */}
                        <label className="label mt-4">Sender Address</label>
                        <input type="text" {...register('senderAddress', { required: true })} className="input w-full" placeholder="Sender Address" />


                    </fieldset>
                    {/* receiver Details */}
                    <fieldset className="fieldset">
                        <h4 className="text-2xl font-semibold">Receiver Details</h4>
                        {/* receiver name */}
                        <label className="label">Receiver Name</label>
                        <input type="text" {...register('receiverName', { required: true })} className="input w-full" placeholder="Receiver Name" />

                        {/* receiver email */}
                        <label className="label">Receiver Email</label>
                        <input type="email" {...register('receiverEmail', { required: true })} className="input w-full" placeholder="Receiver Email" />

                        {/* receiver region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver Regions</legend>
                            <select {...register('receiverRegion', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a region</option>
                                {
                                    regions.map((r, i) => <option key={i} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* receiver district */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver District</legend>
                            <select {...register('receiverDistrict', { required: true })} defaultValue="" className="select w-full">
                                <option value="" disabled={true}>Pick a district</option>
                                {
                                    districtsByRegion(receiverRegion).map((d, i) => <option key={i} value={d}>{d}</option>)
                                }
                            </select>
                        </fieldset>


                        {/* receiver address */}
                        <label className="label mt-4">Receiver Address</label>
                        <input type="text" {...register('receiverAddress', { required: true })} className="input w-full" placeholder="Receiver Address" />


                    </fieldset>
                </div>
                <input type="submit" className='btn btn-primary mt-8 text-black w-full sm:w-auto' value="Send Parcel" />
            </form>
        </div>
    );
};

export default SendParcel;