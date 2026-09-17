import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackgroundMotion from '../../components/BackgroundMotion';

const TetfundNotAvailable: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center relative overflow-hidden py-16 px-4">
      <BackgroundMotion />

      <div className="container mx-auto max-w-lg relative z-10 text-center">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80">
          {/* Icon */}
          <div className="mx-auto w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 mb-6">
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            Page Not Available
          </h1>

          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto mb-4" />

          {/* Plain text */}
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
            This page is currently not available.
          </p>

          {/* Action Button */}
          <div className="flex justify-center">
            <button
              onClick={() => navigate('/')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-asceta-blue hover:bg-asceta-dark-blue text-white font-semibold text-sm shadow-md transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Return to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TetfundNotAvailable;
