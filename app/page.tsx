import { signOut, signIn } from "@/actions/auth";
import { createClient } from "@/lib/supabase/server";
import Navbar from "./components/layout/Navbar";

export default async function Home() {
	const supabase = await createClient();
	const {
		data: { user }, error
	} = await supabase.auth.getUser();
	if (error) {
  console.error("Error fetching user:", error.message);
} else {
  console.log("Logged in user:", user?.email);
}
  const isSignIn = user ? true : false
	return (
		// <main className="mx-auto mt-20 w-full max-w-xl space-y-4 px-4">
		// 	<h1 className="text-2xl font-bold">Authenticated Home</h1>
		// 	<p className="text-zinc-700">
		// 		Signed in as: <span className="font-medium">{user?.email}</span>
		// 	</p>
		// 	<form action={isSignIn ? signOut : signIn}>
		// 		<button className="rounded bg-black px-4 py-2 text-white">
		// 			{isSignIn? "Sign out" : "Sign in"}
		// 		</button>
		// 	</form>
		// </main>



    <div className="max-w-7xl w-full mx-auto flex justify-center">
      <Navbar/>
    </div>
	);
}
