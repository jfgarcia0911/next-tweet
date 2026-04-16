// app/actions/tweetActions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createTweet(formData: FormData) {
  const supabase = await createClient();
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('You must be logged in to tweet');
  }
  
  const tweetText = formData.get('tweetText') as string;
  
  if (!tweetText || tweetText.trim().length === 0) {
    throw new Error('Tweet cannot be empty');
  }
  
  if (tweetText.length > 280) {
    throw new Error('Tweet cannot exceed 280 characters');
  }
  
  // Insert tweet into database
  const { error } = await supabase
    .from('tweets')
    .insert({
      user_id: user.id,
      text: tweetText.trim(),
    });
  
  if (error) {
    throw new Error('Failed to create tweet');
  }
  
  // Revalidate the home page to show the new tweet
  revalidatePath('/');
  redirect('/');
}