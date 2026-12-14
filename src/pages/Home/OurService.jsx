import React from 'react';
import bitch from '../../assets/service.png'

const services = [
    {
        title: 'Express & Standard Delivery',
        desc: 'We deliver parcels within 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4-6 hours from pick-up to drop-off.',
    },
    {
        title: 'Nationwide Delivery',
        desc: 'We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.',
    },
    {
        title: 'Fulfillment Solution',
        desc: 'We also offer customized service with inventory management support, online order processing, packaging, and after sales support.',
    },
    {
        title: 'Cash on Home Delivery',
        desc: '100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.',
    },
    {
        title: 'Corporate Service / Contract In Logistics',
        desc: 'Customized corporate services which includes warehouse and inventory management support.',
    },
    {
        title: 'Parcel Return',
        desc: 'Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.',
    },
];

const OurService = () => {
    return (
        <section id="services" className='bg-secondary p-6 sm:p-10 lg:p-14 rounded-3xl mx-2 sm:mx-4 shadow-lg'>
            <div className='text-center max-w-2xl mx-auto mb-10'>
                <span className='badge badge-primary text-black font-semibold mb-3'>What We Offer</span>
                <h2 className='text-white text-2xl sm:text-4xl font-bold'>Our Services</h2>
                <p className='text-slate-300 text-sm sm:text-base mt-3'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {services.map((service, idx) => (
                    <div key={idx} className='card bg-base-100 shadow-xl p-7 gap-3 items-center text-center rounded-2xl hover:bg-primary hover:-translate-y-1 transition-all duration-300 group'>
                        <div className='w-14 h-14 rounded-full bg-base-200 group-hover:bg-white/80 flex items-center justify-center transition-colors'>
                            <img className='w-8 h-8' src={bitch} alt={service.title} />
                        </div>
                        <h3 className='font-bold text-secondary text-lg'>{service.title}</h3>
                        <p className='text-sm text-slate-600 group-hover:text-slate-800 leading-relaxed'>{service.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default OurService;