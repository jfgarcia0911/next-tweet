// components/Tweet.tsx
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import type { Tweet } from '@/types/tweet';

interface TweetProps {
  tweet: Tweet;
  showActions?: boolean;  // Bonus: add flexibility
  onDelete?: (id: string) => void; // Bonus: add callbacks
}

export default function Tweet({ tweet, showActions = false, onDelete }: TweetProps) {
  const { profiles, text, created_at } = tweet;
  const { full_name, username, avatar_url } = profiles;
  
  const timeAgo = formatDistanceToNow(new Date(created_at), { addSuffix: true });
  
  return (
    <div className="border rounded-lg p-4 bg-white hover:bg-gray-50 transition-colors">
      <div className="flex space-x-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {avatar_url ? (
            <Image
              src={avatar_url}
              alt={full_name}
              width={48}
              height={48}
              className="rounded-full"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
              {full_name.charAt(0)}
            </div>
          )}
        </div>
        
        {/* Tweet Content */}
        <div className="flex-1">
          <div className="flex items-center space-x-2 flex-wrap">
            <span className="font-bold hover:underline cursor-pointer">
              {full_name}
            </span>
            <span className="text-gray-500 text-sm">
              @{username}
            </span>
            <span className="text-gray-400 text-sm">·</span>
            <span className="text-gray-400 text-sm">
              {timeAgo}
            </span>
          </div>
          
          <p className="mt-1 text-gray-800 whitespace-pre-wrap">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}