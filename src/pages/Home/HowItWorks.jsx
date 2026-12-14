import React from 'react';
import icon from '../../assets/bookingIcon.png'

const steps = [
    {
        title: 'Booking Pick & Drop',
        desc: 'From personal packages to business shipments — we deliver on time, every time.',
    },
    {
        title: 'Cash On Delivery',
        desc: 'Secure nationwide cash collection with fast settlement directly to your account.',
    },
    {
        title: 'Delivery Hub',
        desc: 'Dedicated regional hubs in all 64 districts for rapid sorting and dispatch.',
    },
    {
        title: 'Booking SME & Corporate',
        desc: 'Tailored logistics, bulk pickups, and priority support for growing businesses.',
    },
];

const HowItWorks = () => {
    return (
        <section className='px-4 sm:px-8 lg:px-14 my-14'>
            <div className='mb-8'>
                <span className='badge badge-primary text-black font-semibold mb-2'>Simple Process</span>
                <h2 className='text-secondary font-bold text-2xl sm:text-3xl'>How It Works</h2>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                {steps.map((step, idx) => (
                    <div key={idx} className='card bg-base-100 border border-base-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 gap-2.5 rounded-2xl'>
                        <div className='w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center'>
                            <img className='w-8 h-8' src={icon} alt={step.title} />
                        </div>
                        <h3 className='font-bold text-secondary text-lg mt-1'>{step.title}</h3>
                        <p className='text-sm text-slate-600 leading-relaxed'>{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;