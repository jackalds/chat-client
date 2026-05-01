import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";

function ProtectedRoute() {
	const navigate = useNavigate();
	const auth = useAuth();
	const isAuthenticated = auth.isAuthenticated();

	useEffect(() => {
		if (!isAuthenticated) {
			console.log("user is not authenticated");
			// user is not authenticated
			navigate("/login");
			return;
		}
	});
	return <Outlet />;
}

export default ProtectedRoute;
