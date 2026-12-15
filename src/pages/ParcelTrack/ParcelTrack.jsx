import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxio from '../../hooks/useAxio';
import { FaMagnifyingGlass, FaTruckFast } from 'react-icons/fa6';

const STATUS_ESTIMATE = {
    parcel_created: 'Estimated delivery: 24–72 hours (Awaiting payment/pickup)',
    parcel_paid: 'Payment confirmed — Rider assignment in progress',
    driver_assigned: 'Rider assigned — Pickup scheduled shortly',
    rider_arriving: 'Rider is on the way to pick up your parcel',
    parcel_picked_up: 'In transit — Estimated delivery within 24–48 hours',
    parcel_delivered: 'Delivered successfully',
};

const ParcelTrack = () => {
    const { trackingId } = useParams();
    const [searchId, setSearchId] = useState(trackingId || '');
    const navigate = useNavigate();
    const axiosInstance = useAxio();

    const { data: trackings = [], isLoading } = useQuery({
        queryKey: ['tracking', trackingId],
        enabled: !!trackingId,
        queryFn: async () => {
            const res = await axiosInstance.get(`/trackings/${trackingId}/logs`);
            return res.data;
        }
    });

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchId.trim();
        if (!trimmed) return;
        navigate(`/parcel-track/${encodeURIComponent(trimmed)}`);
    };

    const latestLog = trackings.length > 0 ? trackings[trackings.length - 1] : null;
    const estimateText = latestLog ? (STATUS_ESTIMATE[latestLog.status] || 'Shipment in progress') : null;

    return (
        <div className='p-4 sm:p-8 max-w-4xl mx-auto'>
            <div className='mb-6'>
                <span className='badge badge-primary text-black font-semibold mb-2'>Real-Time Tracking</span>
                <h2 className='text-2xl sm:text-4xl font-bold'>Track Your Parcel</h2>
                <p className='text-base-content/70 text-sm sm:text-base mt-1'>Enter your Duronto tracking ID to view live delivery updates.</p>
            </div>

            <form onSubmit={handleSearch} className='flex flex-col sm:flex-row gap-3 mb-8'>
                <label className='input input-bordered flex items-center gap-2 flex-1 rounded-xl'>
                    <FaMagnifyingGlass className='text-base-content/50' />
                    <input
                        type='text'
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                        placeholder='Enter Tracking ID (e.g., PRCL-20261214-XXXXXX)'
                        className='grow'
                    />
                </label>
                <button type='submit' className='btn btn-primary text-black font-semibold rounded-xl'>
                    Track Now
                </button>
            </form>

            {trackingId && (
                <div className='card bg-base-100 border border-base-200 shadow-sm p-5 sm:p-6 rounded-2xl'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-base-200'>
                        <div>
                            <p className='text-xs uppercase tracking-wider text-base-content/60'>Tracking ID</p>
                            <h3 className='text-lg sm:text-2xl font-bold break-all'>{trackingId}</h3>
                        </div>
                        {estimateText && (
                            <div className='badge badge-outline badge-primary gap-1.5 py-3 px-3 h-auto text-left'>
                                <FaTruckFast />
                                <span className='text-xs sm:text-sm font-medium'>{estimateText}</span>
                            </div>
                        )}
                    </div>

                    {isLoading ? (
                        <div className='flex justify-center py-10'>
                            <span className='loading loading-infinity loading-lg'></span>
                        </div>
                    ) : trackings.length === 0 ? (
                        <div className='text-center py-10 text-base-content/60'>
                            No tracking logs found for <strong>{trackingId}</strong>. Please check the ID and try again.
                        </div>
                    ) : (
                        <ul className="timeline timeline-vertical timeline-compact md:timeline-normal mt-6">
                            {trackings.map(log => (
                                <li key={log._id}>
                                    <div className="timeline-start text-xs sm:text-sm text-base-content/70">
                                        {new Date(log.createdAt).toLocaleString()}
                                    </div>
                                    <div className="timeline-middle">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            className="h-5 w-5 text-primary"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <div className="timeline-end timeline-box bg-base-200 border-base-300">
                                        <span className='text-sm sm:text-base font-medium'>{log.details}</span>
                                    </div>
                                    <hr className='bg-primary/40' />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default ParcelTrack;
