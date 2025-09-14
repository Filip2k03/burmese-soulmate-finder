
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { generatePoem } from '../services/geminiService';
import Loader from './Loader';
import Card from './Card';

const PoemGeneratorPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [poem, setPoem] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const p1n = searchParams.get('p1n');
  const p2n = searchParams.get('p2n');

  const fetchPoem = useCallback(async () => {
    if (!p1n || !p2n) {
      setError("Couple's names not found.");
      setLoading(false);
      return;
    }
    try {
      const generatedPoem = await generatePoem(p1n, p2n);
      setPoem(generatedPoem);
    } catch (e) {
      setError("Could not generate a poem at this time.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [p1n, p2n]);

  useEffect(() => {
    fetchPoem();
  }, [fetchPoem]);

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="p-6">
          <h2 className="text-3xl font-bold text-center text-primary mb-4 font-serif">A Poem for Your Love</h2>
          {loading && <Loader message="Crafting verses for your romance..." />}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {!loading && !error && (
            <div className="text-center whitespace-pre-wrap font-sans text-gray-700 bg-pink-50 p-6 rounded-lg">
              {poem}
            </div>
          )}
          <div className="text-center mt-8">
            <button onClick={() => navigate(-1)} className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-full hover:bg-gray-300 transition-colors">
              Back to Result
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PoemGeneratorPage;
