'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function AgeGate() {
  const [showGate, setShowGate] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    const ageVerified = localStorage.getItem('knotweed-age-verified');
    if (ageVerified !== 'true') {
      setShowGate(true);
    }
  }, []);

  const handleYes = () => {
    localStorage.setItem('knotweed-age-verified', 'true');
    setShowGate(false);
  };

  const handleNo = () => {
    setDenied(true);
  };

  if (!showGate) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        {!denied ? (
          <>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-[#285A3C] mb-3">
                Age Verification Required
              </h2>
              <p className="text-lg text-[#1A1A1A]">
                Are you 21 years of age or older?
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleYes}
                className="w-full bg-[#285A3C] hover:bg-[#1d4229] text-white py-6 text-lg font-semibold rounded-xl transition-colors"
              >
                Yes, I am 21+
              </Button>

              <Button
                onClick={handleNo}
                variant="outline"
                className="w-full border-2 border-[#285A3C] text-[#285A3C] hover:bg-[#F8F7F2] py-6 text-lg font-semibold rounded-xl transition-colors"
              >
                No
              </Button>
            </div>

            <p className="text-xs text-gray-600 mt-6">
              For use only by adults 21 years of age or older. Valid ID required.
            </p>
          </>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#285A3C] mb-3">
                Access Denied
              </h2>
              <p className="text-base text-[#1A1A1A]">
                You must be 21 years of age or older to access this website.
              </p>
            </div>

            <p className="text-sm text-gray-600">
              Licensed by the New York State Office of Cannabis Management.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
