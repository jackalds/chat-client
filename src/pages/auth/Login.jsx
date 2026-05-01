import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";

const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");
	const auth = useAuth();

	const handleLogin = async (e) => {
		e.preventDefault();

		try {
			setIsLoading(true);

			const response = await fetch(
				"http://localhost:5000/api/auth/login",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ email, password }),
				}
			);
			const data = await response.json();

			if (!response.ok) {
				setError(data.message || "Invalid username or password.");
				return;
			}

			const {
				token,
				user: { id: userId, username },
			} = data;

			await auth.login({ id: userId, username, token });
		} catch (error) {
			setError(
				`An error occurred whilst trying to login. Please try again later. ${error}`
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<section className="mx-auto h-full flex grow items-center justify-center bg-linear-to-br from-white to-sky-600/30 w-full">
			<div className="flex flex-col justify-center items-center bg-sky-400 py-8 px-12 rounded-lg">
				<h1 className="mb-10 text-white">Login</h1>

				<form
					onSubmit={handleLogin}
					className="flex flex-col gap-4 items-center d-block"
				>
					<div className="flex flex-col items-start gap-1">
						<label
							htmlFor="email"
							className="text-xs font-semibold sr-only"
						>
							Email
						</label>
						<input
							id="email"
							type="text"
							className="rounded-md p-2 text-sm bg-white"
							value={email}
							placeholder="email"
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>
					<div className="flex flex-col items-start gap-1 mb-4">
						<label
							htmlFor="password"
							className="text-xs font-semibold sr-only"
						>
							Password
						</label>
						<input
							id="password"
							type="password"
							className="rounded-md p-2 text-sm bg-white"
							value={password}
							placeholder="password"
							onChange={(e) => setPassword(e.target.value)}
						/>
					</div>
					<Button type="submit" disabled={isLoading}>
						{isLoading ? "Logging in" : "Login"}
					</Button>
				</form>

				{error && (
					<div className="flex items-center justify-center">
						<p className="text-red-500 text-sm">{error}</p>
					</div>
				)}
			</div>
		</section>
	);
};

export default Login;
