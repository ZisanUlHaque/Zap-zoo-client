import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import useAxios from '../../hooks/useAxios';
import { FaCircleCheck, FaPrint } from 'react-icons/fa6';


const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const [paymentInfo, setPaymentInfo] = useState({});
    const sessionId = searchParams.get('session_id');
    const axiosSecure = useAxios();

    useEffect(() => {
        if (sessionId) {
            axiosSecure.patch(`/payment-success?session_id=${sessionId}`)
                .then(res => {
                    setPaymentInfo({
                        transactionId: res.data.transactionId,
                        trackingId: res.data.trackingId
                    })
                })
        }

    }, [sessionId, axiosSecure])

    const handlePrint = () => {
        window.print();
    };

    const trackingUrl = paymentInfo.trackingId
        ? `${window.location.origin}/parcel-track/${paymentInfo.trackingId}`
        : '';

    return (
        <div className="max-w-lg mx-auto card bg-base-100 border border-base-200 shadow-lg p-6 sm:p-8 rounded-2xl text-center space-y-4">
            <FaCircleCheck className="text-5xl text-success mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-bold">Payment Successful!</h2>
            <div className="text-sm space-y-2 bg-base-200/70 p-4 rounded-xl text-left">
                <p><span className="text-base-content/60">Transaction ID:</span> <strong className="break-all">{paymentInfo.transactionId || 'Processing...'}</strong></p>
                <p><span className="text-base-content/60">Tracking ID:</span> <strong className="break-all">{paymentInfo.trackingId || 'Processing...'}</strong></p>
            </div>
            {trackingUrl && (
                <div className="flex flex-col items-center p-3 bg-white rounded-xl border border-base-300 w-fit mx-auto">
                    <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(trackingUrl)}`}
                        alt="Tracking QR Code"
                        className="w-28 h-28"
                    />
                    <span className="text-xs text-slate-600 mt-1">Scan to Track Parcel</span>
                </div>
            )}
            <div className="flex flex-wrap justify-center gap-3 pt-2 print:hidden">
                <button onClick={handlePrint} className="btn btn-outline rounded-xl gap-2">
                    <FaPrint /> Print Receipt
                </button>
                <Link to="/dashboard/my-parcels" className="btn btn-primary text-black font-semibold rounded-xl">
                    Go to My Parcels
                </Link>
            </div>
        </div>
    );
};

export default PaymentSuccess;