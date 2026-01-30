import { useState, useEffect } from 'react';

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
    webpayCheckout: (request: PaymentRequest) => void;
  }
}

const useInterswitch = () => {
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        // Function to load the script
        const loadScript = () => {
            // Check if script is already loaded
            if (document.querySelector('script[src*="inline-checkout.js"]')) {
                setIsScriptLoaded(true);
                return;
            }

            const script = document.createElement('script');
            // Determine URL based on environment - usually we might fetch this config or default to QA for dev
            // Ideally backend returns the mode, but script src depends on it too?
            // "To go live, change src value to 'https://newwebpay.interswitchng.com/inline-checkout.js'"
            // "QA: https://newwebpay.qa.interswitchng.com/inline-checkout.js"
            
            // We can default to QA (TEST) here, or possibly pass it as an argument?
            // Let's rely on an env var or just default to QA if not specified.
            // For now, hardcode to QA/TEST as per plan, user can change for prod.
            // A better way is to pass 'mode' to the hook, but let's default to TEST.
            const isLive = import.meta.env.VITE_INTERSWITCH_ENV === 'LIVE';
            script.src = isLive 
                ? "https://newwebpay.interswitchng.com/inline-checkout.js"
                : "https://newwebpay.qa.interswitchng.com/inline-checkout.js";
                
            script.async = true;
            
            script.onload = () => {
                setIsScriptLoaded(true);
            };

            script.onerror = () => {
                setLoadError('Failed to load Interswitch payment script.');
            };

            document.body.appendChild(script);
        };

        loadScript();

        // Cleanup? Usually scripts stay once loaded.
    }, []);

    const initializePayment = (paymentDetails: PaymentRequest) => {
        if (!isScriptLoaded) {
            console.error("Interswitch script not loaded yet.");
            return;
        }

        if (window.webpayCheckout) {
            window.webpayCheckout(paymentDetails);
        } else {
            console.error("webpayCheckout function not found on window object.");
        }
    };

    return { initializePayment, isScriptLoaded, loadError };
};

export default useInterswitch;
