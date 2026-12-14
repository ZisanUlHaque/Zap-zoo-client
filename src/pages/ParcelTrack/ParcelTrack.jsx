import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useParams } from 'react-router';
import useAxio from '../../hooks/useAxio';


const ParcelTrack = () => {
    const { trackingId } = useParams();
    const axiosInstance = useAxio();

    const {data: trackings = []} = useQuery({
        queryKey: ['tracking', trackingId],
        queryFn: async () =>{
            const res  = await axiosInstance.get(`/trackings/${trackingId}/logs`)
            return res.data;
        }
    })

    return (
        <div className='p-4 sm:p-8'>
            <h2 className='text-2xl sm:text-4xl font-bold break-all'>Track your package: {trackingId}</h2>
            <p className="mt-2 text-base-content/70">Logs so far: {trackings.length}</p>

            <ul className="timeline timeline-vertical timeline-compact md:timeline-normal mt-6">
                {
                    trackings.map(log => <li key={log._id}>
                    <div className="timeline-start text-sm">
                        {new Date(log.createdAt).toLocaleString()}
                    </div>
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="timeline-end timeline-box">
                        <span className='text-base sm:text-xl'>{log.details}</span>
                    </div>
                    <hr />
                </li>)
                }
            </ul>
        </div>
    );
};

export default ParcelTrack;