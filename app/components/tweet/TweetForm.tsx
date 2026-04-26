// components/TweetForm.tsx
'use client';

import { createTweet } from '@/actions/tweetActions';
import { useState } from 'react';

export default function TweetForm({ userId }: { userId: string }) {
  const [tweetText, setTweetText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setError('');
    
    try {
      await createTweet(formData);
      setTweetText('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }
  
  const remainingChars = 280 - tweetText.length;
  
  return (
    <form action={handleSubmit} className="border rounded-lg p-4 bg-white shadow-sm">
      <textarea
        name="tweetText"
        value={tweetText}
        onChange={(e) => setTweetText(e.target.value)}
        placeholder="What's happening?"
        className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows={3}
        maxLength={280}
      />
      
      <div className="flex justify-between items-center mt-2">
        <span className={`text-sm ${remainingChars < 20 ? 'text-red-500' : 'text-gray-500'}`}>
          {remainingChars} characters left
        </span>
        
        <button
          type="submit"
          disabled={isSubmitting || tweetText.trim().length === 0}
          className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Posting...' : 'Tweet'}
        </button>
      </div>
      
      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}
    </form>
  );
}