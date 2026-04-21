'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'


// Handles user registration (sign-up) with email, password, and username.
// Validates input, creates a new Supabase account, and redirects with messages.
export async function signUp(formData: FormData) {
  const supabase = await createClient()
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const username = String(formData.get('username') ?? '').trim()

  if (!email || !password || !username) {
    redirect('/login?message=Please+fill+in+username%2C+email%2C+and+password')
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  })

  if (error) {
    redirect(`/login?message=${encodeURIComponent(error.message)}`)
  }

  redirect('/login?message=Check+your+email+to+confirm+your+account')
}


// Handles user login (sign-in) with email and password.
// Validates input, authenticates with Supabase, and redirects accordingly.
export async function signIn(formData: FormData) {
  const supabase = await createClient()
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    redirect('/login?message=Email+and+password+are+required')
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirect(`/login?message=${encodeURIComponent(error.message)}`)
  }

  redirect('/')
}

// Logs out the current user by clearing their Supabase session.
// Optionally redirects to the login page after sign-out.
export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  // redirect('/login')
}

// Initiates OAuth login with GitHub.
// Redirects the user to GitHub’s sign-in flow and handles errors.
export async function signInWithGitHub() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  })
  if (error) {
    redirect(`/login?message=${encodeURIComponent(error.message)}`)
  }
  if (data.url) {
    redirect(data.url)
  }
  redirect('/login?message=Unable+to+start+GitHub+sign-in')
}