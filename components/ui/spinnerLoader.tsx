import React from "react";

const SpinnerLoader = () => {
  return (
    <span className="mr-2" id="spinner">
      <svg
        className="animate-spin h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A8.001 8.001 0 0120 12h-4a3.999 3.999 0 00-3.395-3.975L9 9.332V4h4l.002 3.975A7.969 7.969 0 0116 12H4v5.291z"
        ></path>
      </svg>
    </span>
  );
};

export default SpinnerLoader;
