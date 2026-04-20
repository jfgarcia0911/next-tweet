// types/tweet.ts
export interface Profile {
  id: string;
  full_name: string;
  username: string;
  avatar_url: string | null;
}

export interface Tweet {
  id: string;
  text: string;
  created_at: string;
  profiles: Profile;
}

// Optional: For form creation
export interface CreateTweetInput {
  text: string;
  userId: string;
}

// Optional: For API responses
export interface TweetWithAuthor extends Tweet {
  author: Profile;
}