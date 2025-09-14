import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// SVG Icons for the mute button and mobile menu
const MutedIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" /> <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l-4-4m0 4l4-4" /> </svg> );
const UnmutedIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /> </svg> );

interface HeaderProps {
  isMuted: boolean;
  toggleMute: () => void;
}

const Header: React.FC<HeaderProps> = ({ isMuted, toggleMute }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinkClasses = (path: string, isMobile: boolean = false) => 
    `font-medium transition-colors duration-300 ${ isMobile ? 'block px-4 py-3 text-lg' : 'px-4 py-2 text-sm rounded-md' } ${
      location.pathname === path 
        ? 'text-primary' 
        : 'text-text-dark hover:text-primary'
    }`;
  
  const NavLinks = ({ isMobile = false }) => (
    <>
      <Link to="/calculator" className={navLinkClasses('/calculator', isMobile)}>Calculator</Link>
      <Link to="/history" className={navLinkClasses('/history', isMobile)}>History</Link>
    </>
  );

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <span role="img" aria-label="heart" className="text-2xl">💖</span>
          <h1 className="text-lg font-bold text-primary font-serif">Burmese Soulmate Finder</h1>
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          <NavLinks />
          <button 
            onClick={toggleMute} 
            className="p-2 rounded-full text-text-dark hover:bg-pink-100 transition-colors" 
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <MutedIcon /> : <UnmutedIcon />}
          </button>
        </div>
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={toggleMute} 
            className="p-2 rounded-full text-text-dark hover:bg-pink-100 transition-colors mr-2" 
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <MutedIcon /> : <UnmutedIcon />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2" aria-label="Open menu">
             <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-text-dark transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-text-dark transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-text-dark transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm absolute top-full left-0 w-full shadow-lg">
           <div className="container mx-auto px-4 py-2 flex flex-col items-center">
             <NavLinks isMobile={true} />
           </div>
        </div>
      )}
    </header>
  );
};

export default Header;