import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Heart from './Heart';

const HomePage: React.FC = () => {
  return (
    <div className="relative overflow-hidden flex-grow flex items-center justify-center">
      {/* Background hearts */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Heart key={i} />
      ))}
      <div className="text-center z-10 p-4">
        <Card className="max-w-2xl mx-auto backdrop-blur-md bg-white/80">
          <span role="img" aria-label="two hearts" className="text-6xl">💕</span>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-3 font-serif">
            Burmese Soulmate Finder
          </h1>
          <p className="text-lg text-gray-700 mb-8 max-w-lg mx-auto">
            Discover your romantic compatibility through the wisdom of traditional Burmese astrology, enhanced by the magic of modern AI.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/calculator"
              className="w-full sm:w-auto bg-primary text-white font-bold py-3 px-10 rounded-full text-lg shadow-lg hover:bg-pink-500 transition-transform transform hover:scale-105 duration-300"
            >
              Find Your Match
            </Link>
             <Link
              to="/single-finder"
              className="w-full sm:w-auto bg-secondary text-yellow-900 font-bold py-3 px-10 rounded-full text-lg shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300"
            >
              I'm Single
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HomePage;