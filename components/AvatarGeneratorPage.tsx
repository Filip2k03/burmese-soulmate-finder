import React, { useState, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { generateAvatar } from '../services/geminiService';
import Loader from './Loader';
import Card from './Card';

const styleOptions = [
  'Burmese traditional dress',
  'Modern chic outfits',
  'Anime art style',
  'Fantasy adventurers'
];

const AvatarGeneratorPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [image1Preview, setImage1Preview] = useState<string | null>(null);
  const [image2Preview, setImage2Preview] = useState<string | null>(null);

  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('Burmese traditional dress');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const p1n = searchParams.get('p1n');
  const p2n = searchParams.get('p2n');

  const image1InputRef = useRef<HTMLInputElement>(null);
  const image2InputRef = useRef<HTMLInputElement>(null);

  const fileToBase64 = (file: File): Promise<{ data: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        resolve({ data: base64Data, mimeType: file.type });
      };
      reader.onerror = (error) => reject(error);
    });
  };
  
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>, 
    setImage: React.Dispatch<React.SetStateAction<File | null>>, 
    setPreview: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const handleClearImages = () => {
    setImage1(null);
    setImage1Preview(null);
    setImage2(null);
    setImage2Preview(null);
    if (image1InputRef.current) {
      image1InputRef.current.value = '';
    }
    if (image2InputRef.current) {
      image2InputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image1 || !image2) {
      setError('Please upload photos for both partners.');
      return;
    }
    if (!description) {
      setError('Please provide a description for the couple.');
      return;
    }
    setError('');
    setLoading(true);
    setAvatarUrl('');

    try {
      const image1Data = await fileToBase64(image1);
      const image2Data = await fileToBase64(image2);
      const fullDescription = `${p1n} and ${p2n}, ${description}`;
      
      const url = await generateAvatar(image1Data, image2Data, fullDescription, style);
      setAvatarUrl(url);
    } catch (e) {
      setError('Could not generate an avatar. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="p-4 md:p-6">
          <h2 className="text-3xl font-bold text-center text-primary mb-4 font-serif">Create Your Couple Avatar</h2>
          <p className="text-center text-gray-600 mb-6">Upload a photo of each partner, describe yourselves, and let AI create a magical portrait.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-2">
              <div className="flex flex-col items-center">
                <label htmlFor="image1" className="block text-sm font-bold text-text-dark mb-2">Partner 1's Photo</label>
                <div className="h-32 w-32 sm:h-40 sm:w-40 mb-2">
                  {image1Preview ? (
                    <img src={image1Preview} alt="Partner 1 preview" className="rounded-lg h-full w-full object-cover shadow-md"/>
                  ) : (
                    <div className="h-full w-full bg-pink-50 rounded-lg border-2 border-dashed border-pink-200 flex items-center justify-center">
                      <span className="text-pink-400 text-xs text-center p-2">Upload Photo</span>
                    </div>
                  )}
                </div>
                <input ref={image1InputRef} type="file" id="image1" accept="image/*" onChange={(e) => handleImageChange(e, setImage1, setImage1Preview)} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-primary hover:file:bg-pink-100" required />
              </div>
              <div className="flex flex-col items-center">
                <label htmlFor="image2" className="block text-sm font-bold text-text-dark mb-2">Partner 2's Photo</label>
                 <div className="h-32 w-32 sm:h-40 sm:w-40 mb-2">
                  {image2Preview ? (
                    <img src={image2Preview} alt="Partner 2 preview" className="rounded-lg h-full w-full object-cover shadow-md"/>
                  ) : (
                    <div className="h-full w-full bg-pink-50 rounded-lg border-2 border-dashed border-pink-200 flex items-center justify-center">
                      <span className="text-pink-400 text-xs text-center p-2">Upload Photo</span>
                    </div>
                  )}
                </div>
                <input ref={image2InputRef} type="file" id="image2" accept="image/*" onChange={(e) => handleImageChange(e, setImage2, setImage2Preview)} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-primary hover:file:bg-pink-100" required />
              </div>
            </div>
             <div className="text-right mb-4">
              <button type="button" onClick={handleClearImages} className="text-sm text-gray-500 hover:text-primary font-semibold transition-colors">
                Clear Images
              </button>
            </div>

            <div className="mb-4">
              <label htmlFor="description" className="block text-sm font-bold text-text-dark mb-2">Describe the Couple</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., one with short black hair, the other with long brown hair, both smiling."
                className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow h-24"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-bold text-text-dark mb-3">Choose a Style</label>
              <div className="grid grid-cols-2 gap-3">
                {styleOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStyle(option)}
                    className={`w-full p-3 text-center rounded-lg font-semibold transition-all duration-200 text-sm ${
                      style === option
                        ? 'bg-primary text-white shadow-md scale-105'
                        : 'bg-pink-50 text-pink-700 hover:bg-pink-100 hover:shadow-sm'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className="bg-primary text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-pink-500 transition-transform transform hover:scale-105 duration-300 disabled:bg-gray-400"
              >
                {loading ? 'Generating...' : 'Generate Avatar'}
              </button>
            </div>
          </form>

          {error && <p className="text-red-500 text-center mt-4">{error}</p>}
          
          <div className="mt-8">
            {loading && <Loader message="Painting your love story..." />}
            {avatarUrl && (
              <div className="text-center">
                <h3 className="text-xl font-bold text-text-dark mb-4">Your Avatar!</h3>
                <img src={avatarUrl} alt="Generated couple avatar" className="rounded-lg shadow-lg mx-auto w-full max-w-md" />
                 <a href={avatarUrl} download="couple-avatar.png" className="mt-4 inline-block bg-secondary text-yellow-900 font-bold py-2 px-6 rounded-full hover:bg-yellow-300 transition-colors">Download Image</a>
              </div>
            )}
          </div>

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

export default AvatarGeneratorPage;
