"use client"
import React from 'react';

const DonateCard: React.FC = () => {
  const [visible, setVisible] = React.useState(true);
  const accountDetails = {
    name: 'Amazing Grace Relief',
    bank: 'Community Bank',
    accountNumber: '1234567890',
    iban: 'NG00 0000 0000 0000 0000 00',
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard');
    } catch {
      alert('Unable to copy, please copy manually: ' + text);
    }
  };

  const handleClose = () => {
    // Try to navigate back (close the page) — fallback to hiding the component
    try {
      if (window?.history?.length) {
        window.history.back();
      }
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="relative max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Close button */}
      <button
        aria-label="Close"
        onClick={handleClose}
        className="absolute right-3 top-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
        </svg>
      </button>

      <div className="p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Support Our Work</h2>
        <p className="mt-2 text-gray-600">Your donation helps us reach widows in remote communities. Use the details below to make a transfer.</p>

        <div className="mt-6 grid grid-cols-1 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <div className="text-sm text-gray-700"><span className="font-medium">Account name:</span> {accountDetails.name}</div>
            <div className="text-sm text-gray-700 mt-1"><span className="font-medium">Bank:</span> {accountDetails.bank}</div>
            <div className="flex items-center justify-between mt-3">
              <div className="text-sm text-gray-700"><span className="font-medium">Account number:</span> {accountDetails.accountNumber}</div>
              <button onClick={() => copy(accountDetails.accountNumber)} className="ml-4 px-3 py-1 bg-green-500 text-black rounded-md text-sm font-medium hover:bg-green-600">Copy</button>
            </div>
            <div className="text-sm text-gray-700 mt-2"><span className="font-medium">IBAN:</span> {accountDetails.iban}</div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-100">
            <p className="text-sm text-gray-700">Prefer other ways to give? Contact us at <a href="mailto:info@amazinggrace.org" className="text-green-600 underline">info@amazinggrace.org</a> and we&apos;ll help.</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <a href="#" className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-500">Done</a>
        </div>
      </div>
    </div>
  );
};

export default DonateCard;
