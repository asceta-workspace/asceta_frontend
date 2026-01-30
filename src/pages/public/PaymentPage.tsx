import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import useInterswitch from '../../hooks/useInterswitch';

interface PaymentPageProps {
    formType: 'accad' | 'nce' | 'admission';
    title: string;
    backUrl: string;
}

const PaymentPage = ({ formType, title, backUrl }: PaymentPageProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { initializePayment, isScriptLoaded, loadError } = useInterswitch();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
    const [paymentData, setPaymentData] = useState<any>(null);
    const [displayAmount, setDisplayAmount] = useState<string>('Loading...');

    // Fetch payment amount config
    useEffect(() => {
        const fetchConfig = async () => {
            try {
                const response = await api.get(`/payment/config/${formType}`);
                setDisplayAmount(response.data.formatted);
            } catch (err) {
                console.error("Failed to fetch payment config", err);
                setDisplayAmount("Standard Application Fee");
            }
        };

        fetchConfig();
    }, [formType]);

    // Expect applicationId to be passed via location state
    const applicationId = location.state?.applicationId;
    const email = location.state?.email; // Optional, might be useful

    useEffect(() => {
        if (!applicationId) {
            // If no ID, redirect back or show error
            setError('No application found. Please start a fresh application.');
        }
    }, [applicationId]);

    const handleInitiatePayment = async () => {
        if (!applicationId) return;

        setLoading(true);
        setError('');

        try {
            // 1. Initiate Payment on Backend
            const response = await api.post('/payment/initiate', {
                email: email || 'applicant@example.com', // fallback or fetch from user
                form_type: formType,
                form_id: applicationId,
                callback_url: window.location.href // Current page to return to? Webpay inline stays on page usually.
            });

            const { merchant_code, pay_item_id, txn_ref, amount, currency, site_redirect_url, mode } = response.data;

            // 2. Trigger Interswitch Popup
            const paymentRequest = {
                merchant_code,
                pay_item_id,
                txn_ref,
                amount: Number(amount),
                currency: Number(currency),
                site_redirect_url,
                mode: mode as 'TEST' | 'LIVE',
                onComplete: (res: any) => handlePaymentCallback(res, txn_ref)
            };

            console.log("Payment Request", paymentRequest);

            if (isScriptLoaded) {
                initializePayment(paymentRequest);
            } else {
                setError('Payment system is not ready. Please refresh.');
                setLoading(false);
            }

        } catch (err: any) {
            console.error("Payment Initiation Error", err);
            setError(err.response?.data?.message || 'Failed to initiate payment.');
            setLoading(false);
        }
    };

    const handlePaymentCallback = async (response: any, txnRef: string) => {
        console.log("Interswitch Callback:", response);
        // Not all responses mean success, we must verify with backend.

        setStatus('processing');
        setLoading(true);

        try {
            const verifyRes = await api.post('/payment/verify', {
                txn_ref: txnRef,
                // amount: ... if needed
            });

            if (verifyRes.data.status === 'success') {
                setStatus('success');
                setPaymentData(verifyRes.data.data);
            } else {
                setStatus('failed');
                setError(verifyRes.data.message || 'Payment verification failed.');
            }
        } catch (err: any) {
            console.error("Verification Error", err);
            setStatus('failed');
            setError('Payment verification failed. Please contact support if you were debited.');
        } finally {
            setLoading(false);
        }
    };

    if (!applicationId) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="text-center">
                    <h3 className="text-xl font-bold text-red-600 mb-4">Application Not Found</h3>
                    <button onClick={() => navigate(backUrl)} className="text-blue-600 hover:underline">Go Back</button>
                </div>
            </div>
        );
    }

    if (status === 'success') {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                        <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
                    <p className="text-gray-600 mb-6">Your application fee has been paid successfully.</p>
                    <div className="bg-gray-100 p-4 rounded mb-6 text-left text-sm">
                        <p><strong>Reference:</strong> {paymentData?.payment_reference}</p>
                        <p><strong>Amount:</strong> ₦{paymentData?.amount}</p>
                        <p><strong>Date:</strong> {new Date(paymentData?.created_at).toLocaleDateString()}</p>
                    </div>
                    <button onClick={() => navigate(backUrl)} className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-asceta-blue hover:bg-blue-700">
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
                    <p className="mt-2 text-gray-600">Complete your payment to finalize your application</p>
                </div>

                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                    {/* Payment Summary */}
                    <div className="bg-asceta-blue text-white p-6">
                        <h3 className="text-xl font-bold mb-4">Payment Summary</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Application Fee:</span>
                                <span className="font-semibold">{displayAmount}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold border-t border-white border-opacity-30 pt-2 mt-2">
                                <span>Total:</span>
                                <span>{displayAmount}</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        {loadError && (
                            <div className="bg-red-50 p-4 rounded-md text-red-700 text-sm">
                                {loadError}
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-50 p-4 rounded-md text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        <div className="flex flex-col gap-4">
                            <p className="text-gray-700">
                                You are about to pay the application fee via Interswitch WebPay.
                                Please ensure you have your card details ready.
                            </p>

                            <div className="flex items-center gap-4 mt-4">
                                <button
                                    onClick={handleInitiatePayment}
                                    disabled={loading || !isScriptLoaded}
                                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-asceta-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? 'Processing...' : 'Pay with Interswitch'}
                                </button>

                                <button
                                    onClick={() => navigate(backUrl)}
                                    disabled={loading}
                                    className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                            </div>

                            <div className="text-center mt-2">
                                <span className="text-xs text-gray-500">Secured by Interswitch</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
