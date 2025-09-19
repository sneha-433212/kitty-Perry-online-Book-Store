import React from 'react';

const Modal = ({ isModelOpen, setIsModelOpen, children }) => {
  if (!isModelOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white bg-opacity-8 backdrop-blur-md border border-amber-600 rounded-lg shadow-lg p-6 w-full max-w-md relative">
        <button
          className="absolute -top-3 -right-3 text-gray-700 text-2xl bg-white rounded-full px-2 pb-1 shadow hover:bg-gray-300"

          onClick={() => setIsModelOpen(false)}
          aria-label="Close modal"
          title="Close"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;

