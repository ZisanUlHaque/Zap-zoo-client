import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import useAxios from '../../../hooks/useAxios';
import { FaBoxOpen, FaCircleCheck, FaClock, FaTruckFast, FaWallet } from 'react-icons/fa6';

const UserDashboardHome = () => {
    const { user } = useAuth();
    const axiosSecure = useAxios();

    const { data: parcels = [], isLoading } = useQuery({
        queryKey: ['user-dashboard-parcels', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`);
            return res.data;
        }
    });

    const totalParcels = parcels.length;
    const unpaidCount = parcels.filter(p => p.paymentStatus !== 'paid').length;
    const deliveredCount = parcels.filter(p => p.deliveryStatus === 'parcel_delivered').length;
    const inTransitCount = parcels.filter(p => p.paymentStatus === 'paid' && p.deliveryStatus !== 'parcel_delivered').length;
    const totalSpent = parcels
        .filter(p => p.paymentStatus === 'paid')
        .reduce((sum, p) => sum + (Number(p.cost) || 0), 0);

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <span className="loading loading-infinity loading-xl"></span>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl sm:text-4xl font-bold">Welcome back, {user?.displayName || 'Customer'}</h2>
                    <p className="text-sm text-base-content/70 mt-1">Here is an overview of your Duronto shipments.</p>
                </div>
                <Link to="/send-parcel" className="btn btn-primary text-black font-semibold rounded-xl">
                    + Send New Parcel
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Total Parcels</span>
                        <FaBoxOpen className="text-primary text-lg" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{totalParcels}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Pending Payment</span>
                        <FaClock className="text-warning text-lg" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{unpaidCount}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>In Transit</span>
                        <FaTruckFast className="text-info text-lg" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{inTransitCount}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Delivered</span>
                        <FaCircleCheck className="text-success text-lg" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{deliveredCount}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Total Spent</span>
                        <FaWallet className="text-primary text-lg" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">৳ {totalSpent}</p>
                </div>
            </div>

            <div className="card bg-base-100 border border-base-200 shadow-sm p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">Recent Parcels</h3>
                    <Link to="/dashboard/my-parcels" className="link link-primary text-sm font-medium">View All</Link>
                </div>
                {parcels.length === 0 ? (
                    <p className="text-sm text-base-content/60 py-6 text-center">You haven&apos;t booked any parcels yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            <thead>
                                <tr>
                                    <th>Parcel</th>
                                    <th>Tracking ID</th>
                                    <th>Cost</th>
                                    <th>Payment</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {parcels.slice(0, 5).map(parcel => (
                                    <tr key={parcel._id}>
                                        <td className="font-medium">{parcel.parcelName}</td>
                                        <td>
                                            <Link to={`/parcel-track/${parcel.trackingId}`} className="link link-primary font-mono text-xs sm:text-sm">
                                                {parcel.trackingId}
                                            </Link>
                                        </td>
                                        <td>৳ {parcel.cost}</td>
                                        <td>
                                            <span className={`badge badge-sm ${parcel.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                                                {parcel.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                                            </span>
                                        </td>
                                        <td className="text-xs sm:text-sm">{parcel.deliveryStatus || 'pending'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboardHome;
