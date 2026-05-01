import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Registration from "./pages/auth/Registration";
import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthProvider";
import "./app.css";
import Messages from "./pages/Messages";

const router = createBrowserRouter([
	{
		Component: AuthProvider,
		children: [
			{ index: true, path: "/", Component: Messages },
			{ path: "login", Component: Login },
			{ path: "signup", Component: Registration },
			{
				path: "messages",
				Component: ProtectedRoute,
				children: [{ index: true, Component: Messages }],
			},
		],
	},
]);

const App = () => (
	<div className="app max-h-dvh">
		<RouterProvider router={router} />
	</div>
);

export default App;
