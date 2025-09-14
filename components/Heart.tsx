import React from 'react';

const Heart: React.FC = () => {
  const style = {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    fontSize: `${Math.random() * 1.5 + 0.5}rem`,
    animationDuration: `${Math.random() * 5 + 5}s`,
    animationDelay: `${Math.random() * 5}s`,
  };

  return (
    <div className="absolute opacity-0 text-primary animate-float" style={style}>
      💖
    </div>
  );
};

export default Heart;