
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { generateSoulmatePrediction } from '../services/geminiService';
import Loader from './Loader';
import Card from './Card';
import type { SoulmatePrediction } from '../types';

const SingleResultPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState<SoulmatePrediction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const name = searchParams.get('name');
  const birthday = searchParams.get('birthday');
  const preferences = searchParams.get('preferences');

  const fetchPrediction = useCallback(async () => {
    if (!name || !birthday || !preferences) {
      setError("Your details were not found.");
      setLoading(false);
      return;
    }
    try {
      const generatedPrediction = await generateSoulmatePrediction(name, birthday, preferences);
      setPrediction(generatedPrediction);
    } catch (e) {
      setError("Could not generate a prediction at this time. The AI might be busy.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [name, birthday, preferences]);

  useEffect(() => {
    fetchPrediction();
  }, [fetchPrediction]);

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="p-4 md:p-6">
          <h2 className="text-3xl font-bold text-center text-primary mb-4 font-serif">Your Ideal Partner</h2>
          {loading && <Loader message="Sketching your soulmate and reading their stars..." />}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {!loading && !error && prediction && (
            <div className="space-y-6">
              <div>
                <img src={prediction.imageUrl} alt="A sketch of your ideal soulmate" className="rounded-lg shadow-lg mx-auto w-full max-w-md" />
              </div>
              <div className="text-left whitespace-pre-wrap font-sans text-gray-700 bg-pink-50 p-6 rounded-lg">
                <p>{prediction.description}</p>
              </div>
            </div>
          )}
          <div className="text-center mt-8">
            <button onClick={() => navigate('/single-finder')} className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-full hover:bg-gray-300 transition-colors">
              Start Over
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SingleResultPage;