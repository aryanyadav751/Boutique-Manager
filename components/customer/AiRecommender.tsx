
import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { getOutfitRecommendation } from '../../services/geminiService';

interface AiRecommenderProps {
  product: Product;
}

const AiRecommender: React.FC<AiRecommenderProps> = ({ product }) => {
  const [recommendation, setRecommendation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchRecommendation = async () => {
    setIsLoading(true);
    setError('');
    try {
      const result = await getOutfitRecommendation(product);
      setRecommendation(result);
    } catch (err) {
      setError('Failed to get recommendation.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-10 p-6 bg-brand-beige rounded-lg">
      <h3 className="text-lg font-display text-brand-dark">AI Stylist Suggests</h3>
      {isLoading ? (
        <div className="mt-4 text-center">
            <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-4 py-1">
                    <div className="h-4 bg-brand-pink rounded w-3/4"></div>
                    <div className="h-4 bg-brand-pink rounded"></div>
                    <div className="h-4 bg-brand-pink rounded w-5/6"></div>
                </div>
            </div>
        </div>
      ) : error ? (
        <p className="mt-4 text-red-600">{error}</p>
      ) : recommendation ? (
        <p className="mt-4 text-brand-dark leading-relaxed">{recommendation}</p>
      ) : null}
      <button
        onClick={fetchRecommendation}
        disabled={isLoading}
        className="mt-4 text-sm font-semibold text-brand-gold hover:text-brand-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Thinking...' : 'Get Styling Tips'}
      </button>
    </div>
  );
};

export default AiRecommender;
