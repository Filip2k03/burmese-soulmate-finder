import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CalculatorPage from './components/CalculatorPage';
import ResultPage from './components/ResultPage';
import HistoryPage from './components/HistoryPage';
import PoemGeneratorPage from './components/PoemGeneratorPage';
import AvatarGeneratorPage from './components/AvatarGeneratorPage';
import SingleFinderPage from './components/SingleFinderPage';
import SingleResultPage from './components/SingleResultPage';

// A simple component to scroll to top on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


const App: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element programmatically with a reliable CDN link
    audioRef.current = new Audio('https://cdn.pixabay.com/audio/2025/08/17/audio_f499499df2.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
        if (isMuted) {
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        } else {
            audioRef.current.pause();
        }
        setIsMuted(!isMuted);
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen text-text-dark font-sans">
        <Header isMuted={isMuted} toggleMute={toggleMute} />
        <main className="container mx-auto p-4 md:p-6 flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/result" element={<ResultPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/poem" element={<PoemGeneratorPage />} />
            <Route path="/avatar" element={<AvatarGeneratorPage />} />
            <Route path="/single-finder" element={<SingleFinderPage />} />
            <Route path="/single-result" element={<SingleResultPage />} />
          </Routes>
        </main>
        <footer className="text-center p-4 text-gray-500 text-sm">
          Just for fun! Results are not scientifically accurate 😉
        </footer>
      </div>
    </Router>
  );
};

export default App;