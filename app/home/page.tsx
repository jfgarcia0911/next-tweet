// app/page.tsx
import { createClient } from '@/lib/supabase/server';
import Tweet from '@/app/components/tweet/Tweet';
import TweetForm from '@/app/components/tweet/TweetForm';

export default async function HomePage() {
  const supabase = await createClient();
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return <div>Please log in to see tweets</div>;
  }
  
  // First, get the users that the current user follows
  const { data: following } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', user.id);
  
  const followingIds = following?.map(f => f.following_id) || [];
  
  // Then fetch tweets from those users, joining with profiles table
  const { data: tweets } = await supabase
    .from('tweets')
    .select(`
      *,
      profiles:user_id (
        id,
        full_name,
        username,
        avatar_url
      )
    `)
    .in('user_id', followingIds)
    .order('created_at', { ascending: false });
  
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <TweetForm userId={user.id} />
      <div className="mt-6 space-y-4">
        {tweets?.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
}