import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import useAxios from '../../../hooks/useAxios';

const AdminDashboardHome = () => {
    const axiosSecure = useAxios();
    const { data: deliveryStats = [] } = useQuery({
        queryKey: ['delivery-status-stats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/parcels/delivery-status/stats');
            return res.data;
        }
    })

    const getPieChartData = data =>{
        return data.map(item => {
            return {name: item.status, value: item.count}
        })
    }

    return (
        <div>
            <h2 className="text-2xl sm:text-4xl font-bold mb-6">Admin Dashboard</h2>

            <div className="stats stats-vertical lg:stats-horizontal shadow w-full mb-8">
                {
                    deliveryStats.map(stat => <div key={stat._id} className="stat">
                        <div className="stat-figure text-secondary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-8 w-8 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                ></path>
                            </svg>
                        </div>
                        <div className="stat-title text-lg sm:text-xl">{stat._id}</div>
                        <div className="stat-value text-2xl sm:text-3xl">{stat.count}</div>
                        <div className="stat-desc">Delivery status overview</div>
                    </div>)
                }

            </div>
            <div className='w-full h-[320px] sm:h-[400px]'>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            dataKey="value"
                            startAngle={180}
                            endAngle={0}
                            data={getPieChartData(deliveryStats)}
                            cx="50%"
                            cy="80%"
                            outerRadius="110%"
                            fill="#8884d8"
                            label
                            isAnimationActive={true}
                        />
                        <Legend></Legend>
                        <Tooltip></Tooltip>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AdminDashboardHome;