import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { FaCalculator } from 'react-icons/fa6';

const CostCalculator = () => {
    const [warehouses, setWarehouses] = useState([]);
    const [parcelType, setParcelType] = useState('non-document');
    const [weight, setWeight] = useState(1);
    const [senderDistrict, setSenderDistrict] = useState('');
    const [receiverDistrict, setReceiverDistrict] = useState('');

    useEffect(() => {
        fetch('/warehouses.json')
            .then(res => res.json())
            .then(data => setWarehouses(data))
            .catch(() => {});
    }, []);

    const districts = useMemo(() => {
        return [...new Set(warehouses.map(w => w.district))].sort();
    }, [warehouses]);

    const estimatedCost = useMemo(() => {
        if (!senderDistrict || !receiverDistrict) return null;
        const isDocument = parcelType === 'document';
        const isSameDistrict = senderDistrict === receiverDistrict;
        const parsedWeight = Math.max(0.1, parseFloat(weight) || 0);

        if (isDocument) {
            return isSameDistrict ? 60 : 80;
        }
        if (parsedWeight < 3) {
            return isSameDistrict ? 110 : 150;
        }
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parsedWeight - 3;
        const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;
        return Math.round(minCharge + extraCharge);
    }, [parcelType, weight, senderDistrict, receiverDistrict]);

    return (
        <section className='my-14'>
            <div className='card bg-base-100 border border-base-200 shadow-lg rounded-3xl p-6 sm:p-10'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
                    <div className='lg:col-span-5 space-y-3'>
                        <span className='badge badge-primary text-black font-semibold'>Instant Quote</span>
                        <h2 className='text-2xl sm:text-3xl font-bold flex items-center gap-2.5'>
                            <FaCalculator className='text-primary' />
                            Estimate Shipping Cost
                        </h2>
                        <p className='text-sm sm:text-base text-base-content/75 leading-relaxed'>
                            Check your parcel delivery charge across all 64 districts before booking. Transparent pricing with zero hidden fees.
                        </p>
                        {estimatedCost !== null ? (
                            <div className='p-4 rounded-2xl bg-primary/15 border border-primary/30 mt-4'>
                                <p className='text-xs uppercase tracking-wider text-base-content/70'>Estimated Delivery Charge</p>
                                <p className='text-3xl font-extrabold text-base-content mt-1'>৳ {estimatedCost} BDT</p>
                                <p className='text-xs text-base-content/70 mt-1'>
                                    {senderDistrict === receiverDistrict ? 'Within same district (24h express)' : 'Inter-district nationwide (48–72h)'}
                                </p>
                            </div>
                        ) : (
                            <div className='p-4 rounded-2xl bg-base-200 text-sm text-base-content/70'>
                                Select sender and receiver districts to calculate your instant shipping rate.
                            </div>
                        )}
                    </div>

                    <div className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div>
                            <label className='label text-sm font-medium'>Parcel Type</label>
                            <select
                                value={parcelType}
                                onChange={(e) => setParcelType(e.target.value)}
                                className='select select-bordered w-full rounded-xl'
                            >
                                <option value='document'>Document</option>
                                <option value='non-document'>Non-Document (Package)</option>
                            </select>
                        </div>

                        <div>
                            <label className='label text-sm font-medium'>Weight (kg)</label>
                            <input
                                type='number'
                                min='0.1'
                                step='0.5'
                                disabled={parcelType === 'document'}
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                className='input input-bordered w-full rounded-xl'
                                placeholder='Weight in kg'
                            />
                        </div>

                        <div>
                            <label className='label text-sm font-medium'>Pickup District</label>
                            <select
                                value={senderDistrict}
                                onChange={(e) => setSenderDistrict(e.target.value)}
                                className='select select-bordered w-full rounded-xl'
                            >
                                <option value=''>Select pickup district</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className='label text-sm font-medium'>Delivery District</label>
                            <select
                                value={receiverDistrict}
                                onChange={(e) => setReceiverDistrict(e.target.value)}
                                className='select select-bordered w-full rounded-xl'
                            >
                                <option value=''>Select delivery district</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        <div className='sm:col-span-2 pt-2'>
                            <Link to='/send-parcel' className='btn btn-primary text-black font-semibold w-full rounded-xl'>
                                Book This Parcel Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CostCalculator;
