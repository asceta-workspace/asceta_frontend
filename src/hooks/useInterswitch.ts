import { useState } from 'react';

// Define the Interswitch request interface
interface PaymentRequest {
  merchant_code: string;
  pay_item_id: string;
  txn_ref: string;
  amount: number;
  currency: number;
  site_redirect_url: string;
  mode: 'TEST' | 'LIVE';
  onComplete: (response: any) => void;
}

// Extend window interface to include webpayCheckout
declare global {
  interface Window {
    webpayCheckout?: (request: PaymentRequest) => void;
  }
}

const useInterswitch = () => {
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    const [loadError, setLoadError] = useState('');

    const loadScript = (mode: 'TEST' | 'LIVE'): Promise<void> => {
        return new Promise((resolve, reject) => {
            const src = mode === 'LIVE' 
                ? "https://newwebpay.interswitchng.com/inline-checkout.js"
                : "https://newwebpay.qa.interswitchng.com/inline-checkout.js";

            // Check if script is already loaded
            if (document.querySelector(`script[src="${src}"]`) && window.webpayCheckout) {
                setIsScriptLoaded(true);
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            
            script.onload = () => {
                setIsScriptLoaded(true);
                resolve();
            };

            script.onerror = () => {
                const msg = 'Failed to load Interswitch payment script.';
                setLoadError(msg);
                reject(new Error(msg));
            };

            document.body.appendChild(script);
        });
    };

    const initializePayment = async (paymentDetails: PaymentRequest) => {
        setLoadError('');
        try {
            await loadScript(paymentDetails.mode);

            if (window.webpayCheckout) {
                window.webpayCheckout(paymentDetails);
            } else {
                console.error("webpayCheckout function not found on window object.");
                setLoadError("Payment system initialization failed.");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return { initializePayment, isScriptLoaded, loadError };
};

export default useInterswitch;