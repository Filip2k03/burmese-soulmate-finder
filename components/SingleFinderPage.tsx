
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';

const InputField = ({ label, id, type, value, onChange, placeholder, required = true }: { label: string, id: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, required?: boolean }) => (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-bold text-text-dark mb-2">{label}</label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow`}
        required={required}
      />
    </div>
);

const SingleFinderPage: React.FC = () => {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [preferences, setPreferences] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !birthday || !preferences) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    
    const params = new URLSearchParams();
    params.append('name', name);
    params.append('birthday', birthday);
    params.append('preferences', preferences);
    
    navigate(`/single-result?${params.toString()}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <h2 className="text-3xl font-bold text-center text-primary mb-2 font-serif">Discover Your Ideal Partner</h2>
        <p className="text-center text-gray-600 mb-6">Tell us about yourself and what you're looking for, and we'll paint a picture of your perfect match.</p>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
            <InputField label="Your Name" id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Chan Myae" />
            <InputField label="Your Birthday" id="birthday" type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} placeholder="" />
            <div className="mb-4">
              <label htmlFor="preferences" className="block text-sm font-bold text-text-dark mb-2">What are you looking for in a partner?</label>
              <textarea
                id="preferences"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., someone kind and funny, who loves to travel and enjoys quiet evenings..."
                className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow h-28"
                required
              />
            </div>
          <div className="text-center mt-8">
            <button
              type="submit"
              className="bg-primary text-white font-bold py-3 px-12 rounded-full text-lg shadow-lg hover:bg-pink-500 transition-transform transform hover:scale-105 duration-300"
            >
              Describe My Soulmate
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default SingleFinderPage;
