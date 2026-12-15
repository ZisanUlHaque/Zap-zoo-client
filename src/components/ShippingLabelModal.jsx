import React from 'react';
import { FaPrint, FaXmark } from 'react-icons/fa6';
import Logo from './logo';

const ShippingLabelModal = ({ parcel, onClose }) => {
    if (!parcel) return null;

    const trackingUrl = `${window.location.origin}/parcel-track/${parcel.trackingId}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(trackingUrl)}`;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:bg-white print:p-0">
            <div className="bg-base-100 text-base-content w-full max-w-xl rounded-2xl shadow-2xl border border-base-300 overflow-hidden print:shadow-none print:border-2 print:border-black print:max-w-none">
                <div className="flex items-center justify-between px-6 py-4 border-b border-base-200 print:hidden">
                    <h3 className="font-bold text-lg">Shipping Label &amp; Invoice</h3>
                    <button onClick={onClose} className="btn btn-sm btn-ghost btn-circle" aria-label="Close">
                        <FaXmark />
                    </button>
                </div>

                {/* Printable Label Body */}
                <div className="p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-base-300 pb-4">
                        <div>
                            <Logo />
                            <p className="text-xs text-base-content/60 mt-1">Express Nationwide Courier</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs uppercase text-base-content/60">Tracking ID</p>
                            <p className="font-mono font-bold text-base sm:text-lg">{parcel.trackingId || 'Pending'}</p>
                            {parcel.deliveryOtp && (
                                <p className="text-xs mt-1">
                                    Delivery PIN: <span className="badge badge-primary text-black font-bold">{parcel.deliveryOtp}</span>
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                        <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="p-3 rounded-xl bg-base-200/70">
                                <p className="text-xs font-semibold uppercase text-base-content/60 mb-1">From (Sender)</p>
                                <p className="font-bold">{parcel.senderName}</p>
                                <p className="text-xs text-base-content/75">{parcel.senderDistrict}, {parcel.senderRegion}</p>
                                <p className="text-xs text-base-content/75">{parcel.senderAddress}</p>
                            </div>
                            <div className="p-3 rounded-xl bg-base-200/70">
                                <p className="text-xs font-semibold uppercase text-base-content/60 mb-1">To (Receiver)</p>
                                <p className="font-bold">{parcel.receiverName}</p>
                                <p className="text-xs text-base-content/75">{parcel.receiverDistrict}, {parcel.receiverRegion}</p>
                                <p className="text-xs text-base-content/75">{parcel.receiverAddress}</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center p-2 bg-white rounded-xl border border-base-300">
                            <img src={qrUrl} alt={`QR code for ${parcel.trackingId}`} className="w-28 h-28" />
                            <span className="text-[10px] text-slate-600 mt-1 font-medium">Scan to Track</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-dashed border-base-300 text-sm">
                        <div>
                            <span className="text-base-content/60">Parcel: </span>
                            <span className="font-semibold">{parcel.parcelName}</span>
                            {parcel.parcelWeight && <span className="text-base-content/60"> ({parcel.parcelWeight} kg)</span>}
                        </div>
                        <div>
                            <span className="text-base-content/60">Cost: </span>
                            <span className="font-bold">৳ {parcel.cost}</span>
                            <span className={`ml-2 badge badge-sm ${parcel.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                                {parcel.paymentStatus === 'paid' ? 'PAID' : 'UNPAID'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-2 px-6 py-4 bg-base-200/60 border-t border-base-200 print:hidden">
                    <button onClick={onClose} className="btn btn-ghost rounded-xl">Close</button>
                    <button onClick={handlePrint} className="btn btn-primary text-black font-semibold rounded-xl gap-2">
                        <FaPrint /> Print / Save PDF
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShippingLabelModal;
