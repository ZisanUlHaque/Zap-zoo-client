import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import useAxios from '../../../hooks/useAxios';
import { FaCircleCheck, FaMoneyBillWave, FaMotorcycle } from 'react-icons/fa6';

const RiderDashboardHome = () => {
    const { user } = useAuth();
    const axiosSecure = useAxios();

    const { data: assigned = [] } = useQuery({
        queryKey: ['rider-dash-assigned', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/rider?riderEmail=${user.email}&deliveryStatus=driver_assigned`);
            return res.data;
        }
    });

    const { data: completed = [] } = useQuery({
        queryKey: ['rider-dash-completed', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/rider?riderEmail=${user.email}&deliveryStatus=parcel_delivered`);
            return res.data;
        }
    });

    const totalEarnings = completed.reduce((sum, parcel) => {
        const rate = parcel.senderDistrict === parcel.receiverDistrict ? 0.8 : 0.6;
        return sum + (Number(parcel.cost) || 0) * rate;
    }, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl sm:text-4xl font-bold">Rider Dashboard</h2>
                    <p className="text-sm text-base-content/70 mt-1">Welcome, {user?.displayName || 'Rider'}. Track your active pickups and earnings.</p>
                </div>
                <Link to="/dashboard/assign-deliveries" className="btn btn-primary text-black font-semibold rounded-xl">
                    View Assigned Pickups
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="card bg-base-100 border border-base-200 shadow-sm p-6 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Pending Pickups</span>
                        <FaMotorcycle className="text-primary text-xl" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{assigned.length}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-6 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Completed Deliveries</span>
                        <FaCircleCheck className="text-success text-xl" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">{completed.length}</p>
                </div>

                <div className="card bg-base-100 border border-base-200 shadow-sm p-6 rounded-2xl">
                    <div className="flex items-center justify-between text-base-content/70 text-sm">
                        <span>Total Earnings</span>
                        <FaMoneyBillWave className="text-primary text-xl" />
                    </div>
                    <p className="text-3xl font-extrabold mt-2">৳ {Math.round(totalEarnings)}</p>
                </div>
            </div>
        </div>
    );
};

export default RiderDashboardHome;
