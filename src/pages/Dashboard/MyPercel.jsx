import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';


import { FiEdit } from 'react-icons/fi';
import { FaMagnifyingGlass, FaPrint, FaTrashCan } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import useAxios from '../../hooks/useAxios';
import useAuth from '../../hooks/useAuth';
import ShippingLabelModal from '../../components/ShippingLabelModal';

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxios();
    const [labelParcel, setLabelParcel] = useState(null);

    const { data: parcels = [], refetch } = useQuery({
        queryKey: ['my-parcels', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`);
            return res.data;
        }
    })

    const handleParcelDelete = id => {
        console.log(id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                axiosSecure.delete(`/parcels/${id}`)
                    .then(res => {
                        console.log(res.data);

                        if (res.data.deletedCount) {
                            // refresh the data in the ui
                            refetch();

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your parcel request has been deleted.",
                                icon: "success"
                            });
                        }

                    })


            }
        });

    }

    const handlePayment = async (parcel) => {
        const paymentInfo = {
            cost: parcel.cost,
            parcelId: parcel._id, 
            senderEmail: parcel.senderEmail,
            parcelName: parcel.parcelName,
            trackingId: parcel.trackingId
        }
        const res = await axiosSecure.post('/payment-checkout-session', paymentInfo);

        console.log(res.data.url);
        window.location.assign(res.data.url);
    }

    return (
        <div>
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">All of my parcels: {parcels.length}</h2>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Cost</th>
                            <th>Payment</th>
                            <th>Tracking Id</th>
                            <th>Delivery PIN</th>
                            <th>Delivery Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            parcels.map((parcel, index) => <tr key={parcel._id}>
                                <th>{index + 1}</th>
                                <td>{parcel.parcelName}</td>
                                <td>{parcel.cost}</td>
                                <td>
                                    {
                                        parcel.paymentStatus === 'paid' ?
                                            <span className='text-green-600 font-medium'>Paid</span>
                                            :
                                            <button onClick={() => handlePayment(parcel)} className="btn btn-sm btn-primary text-black">Pay</button>

                                    }
                                </td>
                                <td>
                                    <Link className="link link-primary" to={`/parcel-track/${parcel.trackingId}`}>{parcel.trackingId}</Link>
                                </td>
                                <td>
                                    {parcel.deliveryOtp ? (
                                        <span className="badge badge-outline font-mono font-bold">{parcel.deliveryOtp}</span>
                                    ) : (
                                        <span className="text-xs text-base-content/50">—</span>
                                    )}
                                </td>
                                <td>{parcel.deliveryStatus}</td>
            
                                <td className="flex items-center gap-2">
                                    <button
                                        onClick={() => setLabelParcel(parcel)}
                                        title="Print Shipping Label & QR"
                                        className='btn btn-sm btn-square hover:bg-primary hover:text-black'>
                                        <FaPrint />
                                    </button>
                                    <Link to={`/parcel-track/${parcel.trackingId}`} title="Track Parcel" className='btn btn-sm btn-square hover:bg-primary hover:text-black'>
                                        <FaMagnifyingGlass />
                                    </Link>
                                    <button className='btn btn-sm btn-square hover:bg-primary hover:text-black'>
                                        <FiEdit></FiEdit>
                                    </button>
                                    <button
                                        onClick={() => handleParcelDelete(parcel._id)}
                                        className='btn btn-sm btn-square hover:bg-primary hover:text-black'>
                                        <FaTrashCan />
                                    </button>
                                </td>
                            </tr>)
                        }

                    </tbody>
                </table>
            </div>
            <ShippingLabelModal parcel={labelParcel} onClose={() => setLabelParcel(null)} />
        </div>
    );
};

export default MyParcels;