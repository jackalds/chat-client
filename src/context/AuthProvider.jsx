import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/common/NavBar";
import { AuthContext } from "./AuthContext";

export const AuthProvider = () => {
	const [user, setUser] = useState(() => {
		const storedUser = localStorage.getItem("user");
		if (!storedUser) return null;
		try {
			return JSON.parse(storedUser);
		} catch {
			return null;
		}
	});
	const navigate = useNavigate();

	const login = (userData) => {
		setUser(userData);
		localStorage.setItem("user", JSON.stringify(userData));
		navigate("/messages");
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem("user");
		navigate("/login");
	};

	const isAuthenticated = () => {
		if (user) return true;
		return false;
	};

	return (
		<AuthContext.Provider value={{ user, isLoading: false, isAuthenticated, login, logout }}>
			<Navbar />
			<Outlet />
		</AuthContext.Provider>
	);
};
