
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getCompatibility } from '../services/astrologyService';
import { generateCompatibilityAdvice } from '../services/geminiService';
import { saveResult } from '../services/localStorageService';
import type { CompatibilityResult } from '../types';
import Loader from './Loader';
import Card from './Card';

const ResultPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const partner1Name = searchParams.get('p1n');
  const partner1Birthday = searchParams.get('p1b');
  const partner2Name = searchParams.get('p2n');
  const partner2Birthday = searchParams.get('p2b');

  useEffect(() => {
    const calculateResult = async () => {
      if (!partner1Name || !partner1Birthday || !partner2Name || !partner2Birthday) {
        setError('Missing partner information. Please go back and fill out the form.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const astroResult = getCompatibility(partner1Birthday, partner2Birthday);
        const geminiAdvice = await generateCompatibilityAdvice(partner1Name, partner2Name, astroResult.analysis);

        const newResult: CompatibilityResult = {
          id: `${partner1Name}-${partner1Birthday}-${partner2Name}-${partner2Birthday}`,
          partner1: { name: partner1Name, birthday: partner1Birthday },
          partner2: { name: partner2Name, birthday: partner2Birthday },
          score: astroResult.score,
          analysis: astroResult.analysis,
          geminiAdvice: geminiAdvice,
          date: new Date().toLocaleDateString(),
        };

        setResult(newResult);
        saveResult(newResult);
      } catch (e) {
        console.error(e);
        setError('Could not calculate compatibility. The AI might be busy. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    calculateResult();
  }, [partner1Name, partner1Birthday, partner2Name, partner2Birthday]);

  const scoreColor = useMemo(() => {
    if (!result) return 'text-gray-500';
    if (result.score >= 85) return 'text-green-500';
    if (result.score >= 65) return 'text-yellow-500';
    return 'text-red-500';
  }, [result]);
  
  const scoreRingStyle = {
    '--value': result?.score || 0,
    '--size': '12rem',
    '--thickness': '1.5rem',
  } as React.CSSProperties;


  if (loading) {
    return <Loader message="Analyzing the stars and consulting the AI..." />;
  }

  if (error) {
    return (
      <Card className="text-center">
        <h2 className="text-2xl font-bold text-red-500 mb-4">An Error Occurred</h2>
        <p className="text-gray-600">{error}</p>
        <Link to="/calculator" className="mt-6 inline-block bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-pink-500 transition-colors">
          Try Again
        </Link>
      </Card>
    );
  }

  if (!result) {
    return null; // Should be covered by loading/error states
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
        <Card>
            <div className="text-center">
                <h2 className="text-3xl font-bold text-primary mb-2 font-serif">Compatibility Result</h2>
                <p className="text-xl font-semibold text-gray-700">{result.partner1.name} & {result.partner2.name}</p>
            </div>
            
            <div className="my-8 flex justify-center">
                <div className="radial-progress text-primary" style={scoreRingStyle}>
                    <span className={`text-5xl font-bold ${scoreColor}`}>{result.score}%</span>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-bold text-text-dark mb-2 border-b-2 border-pink-200 pb-1">Astrological Analysis</h3>
                    <p className="text-gray-700 leading-relaxed">{result.analysis}</p>
                </div>
                 <div>
                    <h3 className="text-xl font-bold text-text-dark mb-2 border-b-2 border-pink-200 pb-1">💖 AI-Powered Advice</h3>
                    <p className="text-gray-700 leading-relaxed bg-pink-50 p-4 rounded-lg">{result.geminiAdvice}</p>
                </div>
            </div>
        </Card>

        <Card>
            <h3 className="text-2xl font-bold text-center text-primary mb-4 font-serif">What's Next?</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
                 <Link to={`/poem?${searchParams.toString()}`} className="text-center w-full md:w-auto bg-secondary text-yellow-900 font-bold py-3 px-6 rounded-full text-lg shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300">
                    Generate a Love Poem
                </Link>
                <Link to={`/avatar?${searchParams.toString()}`} className="text-center w-full md:w-auto bg-secondary text-yellow-900 font-bold py-3 px-6 rounded-full text-lg shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300">
                    Create a Couple Avatar
                </Link>
            </div>
        </Card>
    </div>
  );
};

export default ResultPage;
