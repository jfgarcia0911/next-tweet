import { signIn, signUp, signInWithGitHub, signOut } from "@/actions/auth";

type LoginPageProps = {
	searchParams?: Promise<{ message?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
	const params = await searchParams;
	const message = params?.message;

	return (
		<main className="mx-auto mt-16 grid w-full max-w-3xl gap-6 px-4 md:grid-cols-2">
			<section className="rounded-lg border p-5">
				<h1 className="mb-4 text-xl font-semibold">Sign In</h1>
				<form action={signIn} className="space-y-3">
					<input
						name="email"
						type="email"
						placeholder="Email"
						className="w-full rounded border p-2"
						required
					/>
					<input
						name="password"
						type="password"
						placeholder="Password"
						className="w-full rounded border p-2"
						required
					/>
					<button className="w-full rounded bg-blue-600 px-4 py-2 text-white">
						Login
					</button>
				</form>
				<form action={signInWithGitHub}>
					<button
						type="submit"
						className="w-full rounded bg-zinc-900 px-4 py-2 text-white"
					>
						Continue with GitHub
					</button>
				</form>
			</section>

			<section className="rounded-lg border p-5">
				<h2 className="mb-4 text-xl font-semibold">Sign Up</h2>
				<form action={signUp} className="space-y-3">
					<input
						name="username"
						type="text"
						placeholder="Username"
						className="w-full rounded border p-2"
						required
					/>
					<input
						name="email"
						type="email"
						placeholder="Email"
						className="w-full rounded border p-2"
						required
					/>
					<input
						name="password"
						type="password"
						placeholder="Password"
						className="w-full rounded border p-2"
						required
					/>
					<button className="w-full rounded bg-emerald-600 px-4 py-2 text-white">
						Create account
					</button>
				</form>
			</section>

      <form action={signOut}>
              <button className="rounded bg-black px-4 py-2 text-white">Sign out</button>
            </form>

			{message ? (
				<p className="rounded border bg-zinc-50 p-3 text-sm md:col-span-2">
					{message}
				</p>
			) : null}
		</main>
	);
}
