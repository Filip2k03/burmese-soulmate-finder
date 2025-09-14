import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../services/localStorageService';
import type { CompatibilityResult } from '../types';
import Card from './Card';

const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<CompatibilityResult[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setHistory(getHistory());
  }, []);
  
  const handleViewResult = (result: CompatibilityResult) => {
    const params = new URLSearchParams();
    params.append('p1n', result.partner1.name);
    params.append('p1b', result.partner1.birthday);
    params.append('p2n', result.partner2.name);
    params.append('p2b', result.partner2.birthday);
    navigate(`/result?${params.toString()}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-primary mb-6 font-serif">Your Soulmate History</h2>
      {history.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600 p-8">You have no saved results yet. Try the calculator!</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((result) => (
            <div key={result.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
              <div className="flex-grow">
                <p className="font-bold text-lg text-text-dark break-all">{result.partner1.name} & {result.partner2.name}</p>
                <p className="text-sm text-gray-500">Calculated on {result.date}</p>
              </div>
              <div className="flex items-center gap-4 self-end sm:self-center w-full sm:w-auto justify-between">
                <span className="text-2xl font-bold text-primary">{result.score}%</span>
                <button onClick={() => handleViewResult(result)} className="bg-pink-100 text-primary font-bold py-2 px-4 rounded-full hover:bg-pink-200 transition-colors flex-shrink-0">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
