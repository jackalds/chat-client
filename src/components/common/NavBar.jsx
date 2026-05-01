import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import Button from "./Button";

const Navbar = () => {
	const navigate = useNavigate();
	const auth = useAuth();
	const isAuthenticated = auth.isAuthenticated();

	return (
		<>
			<nav className="w-full bg-sky-400">
				<div className="flex justify-between items-center gap-6 mx-auto px-4 w-full max-w-7xl overflow-visible py-4">
					<span className="flex items-center gap-8">
						<a
							className="flex items-center gap-1 cursor-pointer"
							onClick={() => navigate("/")}
						>
							<span className="navbar-brand-icon" aria-hidden>
								<FontAwesomeIcon
									icon={faEnvelope}
									className="text-2xl mt-0.5 text-white"
								/>
							</span>
							<span className="text-white text-xl font-bold">
								Chatter
							</span>
						</a>
					</span>

					{/* Desktop links */}
					<div className="hidden md:flex items-center gap-2 overflow-visible">
						{isAuthenticated ? (
							<div className="">
								<Button onClick={() => auth.logout()}>
									Log out
								</Button>
							</div>
						) : (
							<>
								<Button onClick={() => navigate("/login")}>
									Log in
								</Button>
								<Button onClick={() => navigate("/signup")}>
									Sign up
								</Button>
							</>
						)}
					</div>
				</div>
			</nav>
		</>
	);
};

export default Navbar;
