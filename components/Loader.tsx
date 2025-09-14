
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-12 h-12 border-4 border-pink-200 border-t-primary rounded-full animate-spin mb-4"></div>
      <p className="text-lg text-text-dark font-semibold">{message}</p>
    </div>
  );
};

export default Loader;
