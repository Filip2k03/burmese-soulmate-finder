import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';

// Define InputField outside the main component to prevent re-creation on re-renders.
const InputField = ({ label, id, type, value, onChange, placeholder }: { label: string, id: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string }) => (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-bold text-text-dark mb-2">{label}</label>
      <input
        type={type}
        id={id}
        name={id} // Added name attribute for better form practices
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow ${type === 'date' && !value ? 'text-gray-400' : ''}`}
        required
      />
    </div>
);

const CalculatorPage: React.FC = () => {
  const [partner1Name, setPartner1Name] = useState('');
  const [partner1Birthday, setPartner1Birthday] = useState('');
  const [partner2Name, setPartner2Name] = useState('');
  const [partner2Birthday, setPartner2Birthday] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partner1Name || !partner1Birthday || !partner2Name || !partner2Birthday) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    
    const params = new URLSearchParams();
    params.append('p1n', partner1Name);
    params.append('p1b', partner1Birthday);
    params.append('p2n', partner2Name);
    params.append('p2b', partner2Birthday);
    
    navigate(`/result?${params.toString()}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <h2 className="text-3xl font-bold text-center text-primary mb-2 font-serif">Enter Your Details</h2>
        <p className="text-center text-gray-600 mb-6">Let's see if the stars align for you and your partner.</p>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-4 border rounded-lg border-pink-200">
              <h3 className="text-xl font-bold text-center text-pink-500 mb-4">Partner 1</h3>
              <InputField label="Name" id="p1n" type="text" value={partner1Name} onChange={(e) => setPartner1Name(e.target.value)} placeholder="e.g., Aung Aung" />
              <InputField label="Birthday" id="p1b" type="date" value={partner1Birthday} onChange={(e) => setPartner1Birthday(e.target.value)} placeholder="" />
            </div>
            <div className="p-4 border rounded-lg border-pink-200">
              <h3 className="text-xl font-bold text-center text-pink-500 mb-4">Partner 2</h3>
              <InputField label="Name" id="p2n" type="text" value={partner2Name} onChange={(e) => setPartner2Name(e.target.value)} placeholder="e.g., Hla Hla" />
              <InputField label="Birthday" id="p2b" type="date" value={partner2Birthday} onChange={(e) => setPartner2Birthday(e.target.value)} placeholder="" />
            </div>
          </div>
          <div className="text-center mt-8">
            <button
              type="submit"
              className="bg-primary text-white font-bold py-3 px-12 rounded-full text-lg shadow-lg hover:bg-pink-500 transition-transform transform hover:scale-105 duration-300"
            >
              Calculate Compatibility
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CalculatorPage;