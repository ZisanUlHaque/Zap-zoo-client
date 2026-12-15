import { useQuery } from '@tanstack/react-query';
import React from 'react';


import useAuth from '../../hooks/useAuth';
import useAxios from '../../hooks/useAxios';
import Swal from 'sweetalert2';

const AssignedDeliveries = () => {
    const { user } = useAuth();
    const axiosSecure = useAxios();

    const { data: parcels = [], refetch } = useQuery({
        queryKey: ['parcels', user?.email, 'driver_assigned'],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/rider?riderEmail=${user.email}&deliveryStatus=driver_assigned`)

            return res.data;
        }
    })

    const handleDeliveryStatusUpdate = (parcel, status, extra = {}) => {
        const statusInfo = { 
            deliveryStatus: status, 
            riderId: parcel.riderId,
            trackingId: parcel.trackingId,
            ...extra
        }

        let message = `Parcel Status is updated with ${status.split('_').join(' ')}`

        axiosSecure.patch(`/parcels/${parcel._id}/status`, statusInfo)
            .then(res => {
                if (res.data.modifiedCount) {
                    refetch();
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: message,
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
            .catch(err => {
                Swal.fire({
                    icon: "error",
                    title: "Verification Failed",
                    text: err?.response?.data?.message || "Could not update delivery status.",
                });
            });
    }

    const handleMarkDelivered = async (parcel) => {
        const { value: formValues } = await Swal.fire({
            title: 'Confirm Delivery Proof',
            html: `
                <div class="text-left space-y-3">
                    <p class="text-sm text-gray-600">${parcel.deliveryOtp ? 'Enter the 4-digit Delivery PIN from the customer:' : 'Add a delivery confirmation note:'}</p>
                    ${parcel.deliveryOtp ? '<input id="swal-otp" type="text" maxlength="4" class="swal2-input w-full m-0" placeholder="4-digit Delivery PIN">' : ''}
                    <input id="swal-note" type="text" class="swal2-input w-full m-0" placeholder="Delivery note (e.g., Handed to receiver)">
                </div>
            `,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Confirm Delivered',
            preConfirm: () => {
                const otpEl = document.getElementById('swal-otp');
                const noteEl = document.getElementById('swal-note');
                const deliveryOtp = otpEl ? otpEl.value.trim() : '';
                const deliveryNote = noteEl ? noteEl.value.trim() : '';
                if (parcel.deliveryOtp && !deliveryOtp) {
                    Swal.showValidationMessage('Please enter the 4-digit Delivery PIN');
                    return false;
                }
                return { deliveryOtp, deliveryNote };
            }
        });

        if (formValues) {
            handleDeliveryStatusUpdate(parcel, 'parcel_delivered', formValues);
        }
    };

    return (
        <div>
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">Parcels Pending Pickup: {parcels.length}</h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Confirm</th>
                            <th>Other Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {parcels.map((parcel, i) => <tr key={parcel._id}>
                            <th>{i + 1}</th>
                            <td>{parcel.parcelName}</td>
                            <td>
                                {
                                    parcel.deliveryStatus === 'driver_assigned'
                                        ? <>
                                            <button
                                                onClick={() => handleDeliveryStatusUpdate(parcel, 'rider_arriving')}
                                                className='btn btn-primary text-black'>Accept</button>
                                            <button className='btn btn-warning text-black ms-2'>Reject</button>
                                        </>
                                        : <span>Accepted</span>
                                }

                            </td>
                            <td>
                                <button
                                    onClick={() => handleDeliveryStatusUpdate(parcel, 'parcel_picked_up')}
                                    className='btn btn-primary text-black'>Mark as Picked Up</button>
                                <button
                                    onClick={() => handleMarkDelivered(parcel)}
                                    className='btn btn-primary text-black mx-2'>Mark as Delivered</button>
                            </td>
                        </tr>)}


                    </tbody>
                </table>
            </div>

        </div >
    );
};

export default AssignedDeliveries;